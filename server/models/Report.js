const mongoose = require('mongoose');
const reportSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  name: { type: String, required: true, trim: true }, email: { type: String, required: true, trim: true, lowercase: true },
  type: { type: String, enum: ['question', 'technical', 'event', 'payment', 'safety', 'suggestion'], default: 'question' },
  subject: { type: String, required: true, trim: true, maxlength: 150 }, message: { type: String, required: true, maxlength: 3000 },
  status: { type: String, enum: ['open', 'in_review', 'resolved'], default: 'open' },
}, { timestamps: true });
module.exports = mongoose.model('Report', reportSchema);
