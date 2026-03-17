const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        // Usamos path.join para crear una ruta absoluta robusta
        // __dirname es 'src/middlewares', así que subimos un nivel y entramos a 'public/uploads'
        const uploadPath = path.join(__dirname, '../../public/uploads/');
        cb(null, uploadPath);
    },
    filename: (req, file, cb) => {
        // Generamos un nombre único con la fecha actual
        cb(null, `${Date.now()}-${file.originalname}`);
    }
});

const fileFilter = (req, file, cb) => {
    const allowed = ['image/jpeg', 'image/png', 'image/jpg'];
    if (allowed.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error('Formato de archivo no soportado. Solo JPG, JPEG y PNG.'), false);
    }
};

const upload = multer({ 
    storage, 
    fileFilter, 
    limits: { fileSize: 1024 * 1024 * 2 } // Límite de 2MB
});

module.exports = upload;