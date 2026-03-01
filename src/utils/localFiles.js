const fs = require('fs');
const path = require('path');

const PRODUCTS_DIR = path.join(__dirname, '../../public/images/admin/productos');
const USERS_DIR    = path.join(__dirname, '../../public/images/users');

function getFile(fileName)   { return `/images/admin/productos/${fileName}`; }
function getAvatar(fileName) { return `/images/users/${fileName}`; }

function deleteFile(fileName) {
  fs.unlink(path.join(PRODUCTS_DIR, path.basename(fileName)), () => {});
}
function deleteAvatar(fileName) {
  fs.unlink(path.join(USERS_DIR, path.basename(fileName)), () => {});
}

// uploadFile / uploadAvatar are no-ops — multer places files directly
function uploadFile()   { return Promise.resolve(); }
function uploadAvatar() { return Promise.resolve(); }

module.exports = { uploadFile, getFile, deleteFile, uploadAvatar, getAvatar, deleteAvatar };
