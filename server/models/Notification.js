const mongoose = require('mongoose');
const notificationSchema = new mongoose.Schema({
  recipient: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true }, event: { type: mongoose.Schema.Types.ObjectId, ref: 'Event' },
  type: { type: String, enum: ['registration_confirmation', 'event_update', 'event_reminder', 'event_cancelled', 'feedback_request'], required: true },
  title: { type: String, required: true }, message: { type: String, required: true }, isRead: { type: Boolean, default: false }, link: { type: String, default: '' },
}, { timestamps: true });
module.exports = mongoose.model('Notification', notificationSchema);
