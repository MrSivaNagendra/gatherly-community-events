const mongoose = require('mongoose');
const registrationSchema = new mongoose.Schema({
  participant: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, event: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
  status: { type: String, enum: ['registered', 'cancelled', 'waitlisted'], default: 'registered' },
  attendance: { type: String, enum: ['pending', 'present', 'absent'], default: 'pending' }, cancelledAt: Date, checkedInAt: Date,
  paymentStatus: { type: String, enum: ['not_required', 'paid', 'refunded'], default: 'not_required' }, paymentReference: { type: String, default: '' },
  registrationType: { type: String, enum: ['individual', 'group'], default: 'individual' }, teamName: { type: String, default: '', maxlength: 100 },
  groupSize: { type: Number, default: 1, min: 1 }, groupMembers: [{ name: { type: String, required: true }, email: { type: String, required: true }, phone: { type: String, default: '' } }],
}, { timestamps: true });
registrationSchema.index({ participant: 1, event: 1 }, { unique: true });
module.exports = mongoose.model('Registration', registrationSchema);
