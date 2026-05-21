
const multer = require('multer');
const path = require('path');

const fileFilter = (req, file, cb) => {
  const ext = path.extname(file.originalname).toLowerCase();
  const allowed = ['.jpg', '.png', '.jpeg', '.webp'];
  if (!allowed.includes(ext)) {
    return cb(new Error('Only images allowed'), false);
  }
  cb(null, true);
};

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
        cb(null, path.join(__dirname, '../uploads/products'));
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  },
});

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 3 * 1024 * 1024 }, 
});

module.exports = { upload };
