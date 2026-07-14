const mongoose = require('mongoose');
const eventSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 120 }, description: { type: String, required: true, maxlength: 5000 },
  category: { type: String, required: true, enum: ['Technology', 'Education', 'Business', 'Sports', 'Arts & Culture', 'Networking'] },
  banner: { type: String, default: '' }, organizer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  location: { type: String, required: true, trim: true }, mode: { type: String, enum: ['offline', 'online', 'hybrid'], default: 'offline' },
  meetingLink: { type: String, default: '' }, startDate: { type: Date, required: true, index: true }, endDate: { type: Date, required: true },
  registrationDeadline: { type: Date, required: true }, capacity: { type: Number, required: true, min: 1 }, registrationCount: { type: Number, default: 0, min: 0 },
  eventType: { type: String, enum: ['free', 'paid'], default: 'free' }, price: { type: Number, default: 0, min: 0 }, currency: { type: String, default: 'INR' },
  allowGroupRegistration: { type: Boolean, default: false }, maxGroupSize: { type: Number, default: 5, min: 2, max: 25 },
  status: { type: String, enum: ['draft', 'published', 'ongoing', 'completed', 'cancelled'], default: 'published' },
  averageRating: { type: Number, default: 0, min: 0, max: 5 }, ratingCount: { type: Number, default: 0 },
}, { timestamps: true });
eventSchema.index({ title: 'text', description: 'text', location: 'text' });
module.exports = mongoose.model('Event', eventSchema);
