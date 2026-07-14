const Report = require('../models/Report');
const asyncHandler = require('../utils/asyncHandler');
exports.create = asyncHandler(async (req, res) => {
  const report = await Report.create({ user: req.user._id, name: req.user.name, email: req.user.email, type: req.body.type, subject: req.body.subject, message: req.body.message });
  res.status(201).json({ success: true, report, message: 'Your report has been submitted' });
});
exports.mine = asyncHandler(async (req, res) => { const reports = await Report.find({ user: req.user._id }).sort('-createdAt'); res.json({ success: true, reports }); });
