const express = require('express');
const path = require('path');
const sequelize = require('./src/config/db');
const { User, Post } = require('./src/models/Post');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Rutas
app.use('/api/auth', require('./src/routes/authRoutes'));

// Manejo de errores global
app.use((err, req, res, next) => {
    res.status(400).json({ status: "error", message: err.message });
});

// Sincronización y arranque
const PORT = process.env.PORT || 3000;
sequelize.sync({ force: false })
    .then(() => {
        console.log('✅ Base de datos conectada');
        app.listen(PORT, () => console.log(`🚀 Servidor en http://localhost:${PORT}`));
    })
    .catch(err => console.error('❌ Error DB:', err));