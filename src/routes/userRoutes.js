const express = require('express');
const router = express.Router();
const protect = require('../middlewares/authMiddleware');
const upload = require('../middlewares/uploadMiddleware');

// Ruta para subir imagen de perfil
router.post('/profile-picture', protect, upload.single('image'), (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: "Por favor, sube un archivo." });
        }

        // Aquí podrías actualizar el campo 'avatar' en tu base de datos MySQL
        // usando req.user.id y req.file.filename

        res.status(200).json({
            status: "success",
            message: "Imagen de perfil subida correctamente",
            data: {
                filename: req.file.filename,
                path: `/uploads/${req.file.filename}`
            }
        });
    } catch (error) {
        res.status(500).json({ status: "error", message: error.message });
    }
});

module.exports = router;