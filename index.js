import express from "express";
import cors from "cors";

const app = express();
app.use(express.json());

// CORS abierto para pruebas (luego puedes restringir a tu dominio del front)
app.use(cors());

// Healthcheck
app.get("/api/health", (req, res) => {
  res.json({ ok: true, service: "backend", time: new Date().toISOString() });
});

// GET de prueba
app.get("/api/hello", (req, res) => {
  res.json({ message: "Hola desde el backend", at: new Date().toISOString() });
});

// POST de eco
app.post("/api/echo", (req, res) => {
  res.json({ you_sent: req.body, received_at: new Date().toISOString() });
});

// Puerto para Render/Railway/etc.
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`API escuchando en http://localhost:${PORT}`);
});
