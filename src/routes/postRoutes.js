const express = require('express');
const router = express.Router();
const protect = require('../middlewares/authMiddleware');

// Supongamos que ya tienes un controlador de posts
// const postController = require('../controllers/postController');

// Ruta Pública: Ver todos los posts
router.get('/', (req, res) => {
    res.json({ message: "Lista de posts públicos" });
});

// Ruta Privada: Crear un post (PROTEGIDA)
router.post('/', protect, (req, res) => {
    // Gracias al middleware, aquí puedes acceder a req.user.id
    res.json({ 
        message: "Post creado exitosamente",
        autorId: req.user.id 
    });
});

module.exports = router;