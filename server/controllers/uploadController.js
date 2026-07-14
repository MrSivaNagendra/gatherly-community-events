const ApiError = require('../utils/ApiError');

function response(folder) {
  return (req, res) => {
    if (!req.file) throw new ApiError(400, 'Please select an image');
    const baseUrl = `${req.protocol}://${req.get('host')}`;
    res.status(201).json({ success: true, url: `${baseUrl}/uploads/${folder}/${req.file.filename}` });
  };
}

exports.eventBanner = response('events');
exports.profilePhoto = response('profiles');
