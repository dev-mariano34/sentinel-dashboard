import { Alert } from "../models/alertModel.js";
import { processAlert } from "../services/alertProcessor.js";

// ✅ POST /api/alerts — Crear alerta con validación
export const createAlert = async (req, res) => {
  try {
    const { source, message } = req.body;

    // Validación de campos obligatorios
    if (!source || !message) {
      return res.status(400).json({
        error: "Los campos 'source' y 'message' son obligatorios."
      });
    }

    if (source.trim().length < 2) {
      return res.status(400).json({
        error: "El campo 'source' debe tener al menos 2 caracteres."
      });
    }

    if (message.trim().length < 5) {
      return res.status(400).json({
        error: "El campo 'message' debe tener al menos 5 caracteres."
      });
    }

    const processed = await processAlert({ source: source.trim(), message: message.trim() });
    const newAlert = new Alert(processed);
    const savedAlert = await newAlert.save();

    res.status(201).json(savedAlert);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ✅ GET /api/alerts — Listar alertas con paginación
export const getAlerts = async (req, res) => {
  try {
    const page  = Math.max(1, parseInt(req.query.page)  || 1);
    const limit = Math.min(100, parseInt(req.query.limit) || 20);
    const skip  = (page - 1) * limit;

    const { severity } = req.query;
    const filter = severity ? { severity } : {};

    const [alerts, total] = await Promise.all([
      Alert.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
      Alert.countDocuments(filter)
    ]);

    res.json({
      data: alerts,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
        hasNext: page < Math.ceil(total / limit),
        hasPrev: page > 1
      }
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ✅ DELETE /api/alerts/:id — Eliminar alerta por ID
export const deleteAlert = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Alert.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ error: "Alerta no encontrada." });
    }

    res.json({ message: "Alerta eliminada correctamente.", id });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ✅ GET /api/alerts/stats — Estadísticas por severidad
export const getStats = async (req, res) => {
  try {
    const [counts, latest] = await Promise.all([
      Alert.aggregate([
        { $group: { _id: "$severity", count: { $sum: 1 } } }
      ]),
      Alert.findOne().sort({ createdAt: -1 }).select("createdAt")
    ]);

    const stats = { high: 0, medium: 0, low: 0, unknown: 0, total: 0 };

    counts.forEach(({ _id, count }) => {
      const key = _id in stats ? _id : "unknown";
      stats[key] += count;
      stats.total += count;
    });

    stats.lastAlert = latest?.createdAt || null;

    res.json(stats);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
