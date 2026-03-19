require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const userRoutes = require("./db/routes/userRoutes");
const { requireAuth } = require("./db/middleware/auth");
const connectDB = require("./db/connect");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(
    cors({
        origin: process.env.BASE_API,
        credentials: true,
    })
);

// Rutas API
app.use("/api/users", userRoutes); 

// Proteger la ruta del juego pero dejamos que el cliente maneje la redirección
app.get("/game.html", requireAuth, (req, res) => {
    res.sendFile(path.join(__dirname, "../game.html"));
});

// Configurar el root del proyecto como archivos estáticos
app.use(express.static(path.join(__dirname, "..")));

// Conexión a MongoDB
connectDB()
    .then(() => {
        console.log("Conexión a MongoDB establecida");
    })
    .catch((err) => {
        console.error("Error al conectar a MongoDB:", err);
        console.error("Detalles de conexión:", {
            mongoUrl: process.env.MONGODB_URL,
            error: err.message,
        });
    });

// Ruta raíz que sirve el index.html
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "../index.html"));
});

// Manejo global de errores
app.use((err, req, res, next) => {
    console.error("Error no capturado:", err);
    res.status(500).json({
        success: false,
        message: "Error interno del servidor",
        error: err.message,
    });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
