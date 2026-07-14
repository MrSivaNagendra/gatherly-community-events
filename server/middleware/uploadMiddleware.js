const multer = require('multer');
const path = require('path');
const crypto = require('crypto');
const ApiError = require('../utils/ApiError');

const makeUpload = (folder) => multer({
  storage: multer.diskStorage({
    destination: (_req, _file, callback) => callback(null, path.join(__dirname, '..', 'uploads', folder)),
    filename: (_req, file, callback) => callback(null, `${Date.now()}-${crypto.randomBytes(6).toString('hex')}${path.extname(file.originalname).toLowerCase()}`),
  }),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, callback) => {
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.mimetype)) return callback(new ApiError(400, 'Only JPG, PNG and WebP images are allowed'));
    callback(null, true);
  },
});

exports.eventBannerUpload = makeUpload('events').single('image');
exports.profilePhotoUpload = makeUpload('profiles').single('image');
