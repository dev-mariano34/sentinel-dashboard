import AlertChart from "./components/AlertChart";
import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API = "http://localhost:3000/api/alerts";

function App() {
  const [alerts, setAlerts]     = useState([]);
  const [filter, setFilter]     = useState("ALL");
  const [stats, setStats]       = useState({ total: 0, high: 0, medium: 0, low: 0, unknown: 0 });
  const [form, setForm]         = useState({ source: "", message: "" });
  const [formError, setFormError] = useState("");
  const [sending, setSending]   = useState(false);

  const fetchAlerts = async () => {
    try {
      const res = await axios.get(API);
      setAlerts(res.data.data);

      // Calcular stats desde los datos recibidos
      const data = res.data.data;
      setStats({
        total:   res.data.pagination.total,
        high:    data.filter(a => a.severity === "high").length,
        medium:  data.filter(a => a.severity === "medium").length,
        low:     data.filter(a => a.severity === "low").length,
        unknown: data.filter(a => a.severity === "unknown").length,
      });
    } catch (error) {
      console.error("Error al obtener alertas:", error);
    }
  };

  useEffect(() => {
    fetchAlerts();
    const interval = setInterval(fetchAlerts, 3000);
    return () => clearInterval(interval);
  }, []);

  // 🗑️ Eliminar alerta
  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API}/${id}`);
      setAlerts(prev => prev.filter(a => a._id !== id));
      setStats(prev => ({ ...prev, total: prev.total - 1 }));
    } catch (error) {
      console.error("Error al eliminar:", error);
    }
  };

  // 📤 Enviar nueva alerta
  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError("");
    setSending(true);
    try {
      await axios.post(API, form);
      setForm({ source: "", message: "" });
      await fetchAlerts();
    } catch (error) {
      setFormError(error.response?.data?.error || "Error al enviar la alerta.");
    } finally {
      setSending(false);
    }
  };

  // 🎯 Filtro
  const filteredAlerts =
    filter === "ALL"
      ? alerts
      : alerts.filter(a => a.severity === filter.toLowerCase());

  const getColor = (severity) => {
    if (severity === "high")   return "red";
    if (severity === "medium") return "orange";
    if (severity === "low")    return "green";
    return "gray";
  };

  const getSeverityColor = (severity) => {
    if (severity === "high")   return "#ff4d4f";
    if (severity === "medium") return "#f97316";
    if (severity === "low")    return "#52c41a";
    return "#64748b";
  };

  return (
    <div className="container">
      <h1>🛡️ Security Dashboard</h1>

      {/* 📊 GRÁFICO */}
      <div className="chart-wrapper">
        <AlertChart alerts={alerts} />
      </div>

      {/* 🔢 CONTADORES */}
      <div className="stats">
        <div>Total: {stats.total}</div>
        <div className="red">High: {stats.high}</div>
        <div className="orange">Medium: {stats.medium}</div>
        <div className="green">Low: {stats.low}</div>
        <div className="gray">Unknown: {stats.unknown}</div>
      </div>

      {/* 📤 FORMULARIO */}
      <form className="alert-form" onSubmit={handleSubmit}>
        <h2>Nueva alerta</h2>
        <div className="form-row">
          <input
            type="text"
            placeholder="Fuente (ej: Firewall)"
            value={form.source}
            onChange={e => setForm({ ...form, source: e.target.value })}
          />
          <input
            type="text"
            placeholder="Mensaje (ej: Failed login attempt)"
            value={form.message}
            onChange={e => setForm({ ...form, message: e.target.value })}
          />
          <button type="submit" disabled={sending}>
            {sending ? "Enviando..." : "Enviar"}
          </button>
        </div>
        {formError && <p className="form-error">{formError}</p>}
      </form>

      {/* 🔘 FILTROS */}
      <div className="filters">
        {["ALL", "HIGH", "MEDIUM", "LOW", "UNKNOWN"].map(f => (
          <button
            key={f}
            className={filter === f ? "active" : ""}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      {/* 🃏 GRID DE ALERTAS */}
      <div className="grid">
        {filteredAlerts.map(alert => (
          <div className={`card ${getColor(alert.severity)}`} key={alert._id}>
            <div className="header">
              <span className="source">{alert.source}</span>
              <span style={{ marginLeft: "8px", color: getSeverityColor(alert.severity) }}>
                {alert.severity.toUpperCase()}
              </span>
              <button
                className="delete-btn"
                onClick={() => handleDelete(alert._id)}
                title="Eliminar alerta"
              >
                ✕
              </button>
            </div>
            <p className="message">{alert.message}</p>
            <div className="footer">
              {new Date(alert.createdAt).toLocaleString()}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
