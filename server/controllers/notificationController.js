const Notification = require('../models/Notification');
const asyncHandler = require('../utils/asyncHandler');
exports.list = asyncHandler(async (req, res) => { const notifications = await Notification.find({ recipient: req.user._id }).sort('-createdAt').limit(50); const unread = await Notification.countDocuments({ recipient: req.user._id, isRead: false }); res.json({ success: true, notifications, unread }); });
exports.read = asyncHandler(async (req, res) => { await Notification.updateOne({ _id: req.params.id, recipient: req.user._id }, { isRead: true }); res.json({ success: true }); });
exports.readAll = asyncHandler(async (req, res) => { await Notification.updateMany({ recipient: req.user._id, isRead: false }, { isRead: true }); res.json({ success: true }); });
