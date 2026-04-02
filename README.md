# 🛡️ SIEM Dashboard — Plataforma de Automatización de Seguridad

Sistema full-stack que simula un **SIEM (Security Information and Event Management)**, capaz de recibir, clasificar automáticamente y visualizar alertas de seguridad en tiempo real.

![Dashboard Preview](./docs/preview.png)

---

## 🚀 Tecnologías

### Backend
| Tecnología | Versión | Uso |
|---|---|---|
| Node.js | 18+ | Runtime |
| Express | 5.x | API REST |
| MongoDB Atlas | — | Base de datos en la nube |
| Mongoose | 9.x | ODM / modelos |
| dotenv | 17.x | Variables de entorno |
| nodemon | 3.x | Hot reload en desarrollo |

### Frontend
| Tecnología | Versión | Uso |
|---|---|---|
| React | 19.x | UI |
| Vite | 8.x | Bundler |
| Axios | 1.x | HTTP client |
| Chart.js + react-chartjs-2 | 4.x / 5.x | Gráfico de barras |

---

## ⚙️ Funcionalidades

- 📥 **Recepción de alertas** vía API REST con validación de campos
- 🤖 **Clasificación automática** de severidad por palabras clave (fallback inteligente)
- 💾 **Persistencia** en MongoDB Atlas
- 📊 **Dashboard en tiempo real** con polling cada 3 segundos
- 📈 **Gráfico de barras** por severidad (High / Medium / Low / Unknown)
- 🔍 **Filtros** por severidad
- 🗑️ **Eliminación** de alertas individuales
- 📤 **Formulario** para enviar alertas desde el dashboard
- 📄 **Paginación** en el endpoint de listado

---

## 📡 API Endpoints

### `POST /api/alerts`
Crea una nueva alerta. La severidad se clasifica automáticamente.

**Body:**
```json
{
  "source": "Firewall",
  "message": "Failed login attempt from IP 192.168.1.105"
}
```

**Respuesta exitosa (201):**
```json
{
  "_id": "abc123",
  "source": "Firewall",
  "message": "Failed login attempt from IP 192.168.1.105",
  "severity": "high",
  "createdAt": "2026-03-29T19:51:53.229Z"
}
```

**Validaciones:**
- `source` y `message` son obligatorios
- `source` debe tener al menos 2 caracteres
- `message` debe tener al menos 5 caracteres

---

### `GET /api/alerts`
Lista alertas con paginación y filtro opcional por severidad.

**Query params:**
| Param | Default | Descripción |
|---|---|---|
| `page` | `1` | Número de página |
| `limit` | `20` | Resultados por página (máx. 100) |
| `severity` | — | Filtrar por `high`, `medium`, `low`, `unknown` |

**Ejemplo:** `GET /api/alerts?page=1&limit=10&severity=high`

**Respuesta (200):**
```json
{
  "data": [...],
  "pagination": {
    "total": 42,
    "page": 1,
    "limit": 10,
    "totalPages": 5,
    "hasNext": true,
    "hasPrev": false
  }
}
```

---

### `DELETE /api/alerts/:id`
Elimina una alerta por su ID.

**Respuesta (200):**
```json
{
  "message": "Alerta eliminada correctamente.",
  "id": "abc123"
}
```

---

### `GET /api/alerts/stats`
Devuelve estadísticas agregadas por severidad.

**Respuesta (200):**
```json
{
  "high": 8,
  "medium": 3,
  "low": 5,
  "unknown": 2,
  "total": 18,
  "lastAlert": "2026-03-29T19:51:53.229Z"
}
```

---

## 🤖 Clasificación automática

El sistema clasifica la severidad de cada alerta analizando el mensaje:

| Palabras clave | Severidad asignada |
|---|---|
| `login`, `failed` | `high` |
| `error`, `warning` | `medium` |
| Cualquier otro mensaje | `low` |

> La integración con **OpenAI GPT-4o-mini** está implementada en el código pero desactivada. Se puede activar configurando una API key válida en el `.env`.

---

## 🗂️ Estructura del proyecto

```
Plataforma-Automatizacion-Seguridad/
├── backend/
│   ├── src/
│   │   ├── app.js                  # Entry point, Express config
│   │   ├── config/
│   │   │   └── db.js               # Conexión MongoDB
│   │   ├── controllers/
│   │   │   └── alertController.js  # Lógica de los endpoints
│   │   ├── models/
│   │   │   └── alertModel.js       # Schema Mongoose
│   │   ├── routes/
│   │   │   └── alertRoutes.js      # Definición de rutas
│   │   ├── services/
│   │   │   ├── alertProcessor.js   # Orquestador de procesamiento
│   │   │   └── openaiService.js    # Clasificación IA (+ fallback)
│   │   └── utils/
│   │       └── logger.js           # Logger de eventos SIEM
│   ├── .env                        # Variables de entorno (no commitear)
│   ├── .gitignore
│   └── package.json
├── dashboard/
│   ├── src/
│   │   ├── App.jsx                 # Componente principal
│   │   ├── App.css                 # Estilos globales
│   │   ├── main.jsx                # Entry point React
│   │   ├── index.css               # Reset y body
│   │   └── components/
│   │       └── AlertChart.jsx      # Gráfico Chart.js
│   ├── index.html
│   └── package.json
└── README.md
```

---

## 🛠️ Instalación y uso

### Requisitos
- Node.js 18 o superior
- Cuenta en [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (gratuita)

### 1. Clonar el repositorio
```bash
git clone https://github.com/tu-usuario/siem-dashboard.git
cd siem-dashboard
```

### 2. Configurar el backend
```bash
cd backend
npm install
```

Crear el archivo `.env` con tus credenciales:
```env
MONGO_URI=mongodb+srv://<usuario>:<password>@cluster.mongodb.net/securityDB
PORT=3000
OPENAI_API_KEY=tu_api_key_aqui  # opcional
```

### 3. Configurar el frontend
```bash
cd ../dashboard
npm install
```

### 4. Levantar el proyecto

**Terminal 1 — Backend:**
```bash
cd backend
npm run dev
# → Servidor en http://localhost:3000
# → MongoDB conectado
```

**Terminal 2 — Frontend:**
```bash
cd dashboard
npm run dev
# → Dashboard en http://localhost:5173
```

### 5. Probar la API

```bash
# Crear una alerta HIGH
curl -X POST http://localhost:3000/api/alerts \
  -H "Content-Type: application/json" \
  -d '{"source": "Firewall", "message": "Failed login attempt from IP 192.168.1.105"}'

# Crear una alerta MEDIUM
curl -X POST http://localhost:3000/api/alerts \
  -H "Content-Type: application/json" \
  -d '{"source": "Web Server", "message": "HTTP 500 error on endpoint /api/users"}'

# Listar alertas
curl http://localhost:3000/api/alerts

# Ver estadísticas
curl http://localhost:3000/api/alerts/stats
```

---

## 🔒 Seguridad

- Las credenciales se manejan exclusivamente mediante variables de entorno
- El archivo `.env` está excluido del repositorio via `.gitignore`
- CORS configurado para desarrollo local

---

## 📌 Posibles mejoras futuras

- [ ] Autenticación con JWT
- [ ] Activar clasificación con OpenAI GPT-4o-mini
- [ ] Deploy en Railway / Render (backend) + Vercel (frontend)
- [ ] Notificaciones en tiempo real con WebSockets
- [ ] Exportar alertas a CSV

---

## 👤 Autor

Desarrollado como proyecto de portfolio de ciberseguridad y desarrollo full-stack.
