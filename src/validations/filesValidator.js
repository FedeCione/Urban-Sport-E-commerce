const path = require('path');

module.exports = {
    inputFileEmpty: (req, res, next) => {
        if (req.files.length === 0) {
            req.fileValidatorError = 'Debes cargar al menos una imagen del producto';
            return next();
        }
        next();
    },
    extFile: (req, res, next) => {
        const filetypes = /jpeg|jpg|png/;
        for (let file of req.files) {
            const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
            const mimetype = filetypes.test(file.mimetype);
            if (!mimetype && !extname) {
                req.fileValidatorError = 'Solo imagenes con las siguientes extensiones (.jpg, .jpeg, .png)';
                return next();
            }
        }
        next();
    },
    sizeFile: (req, res, next) => {
        const maxSize = 5242880; // 5 Megabytes
        for (let file of req.files) {
            if (file.size > maxSize) {
                req.fileValidatorError = 'Tamaño maximo de cada imagen: 5MB';
                return next();
            }
        }
        next();
    }
}