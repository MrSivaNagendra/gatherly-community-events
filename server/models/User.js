const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 80 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true, minlength: 8, select: false },
  googleId: { type: String, unique: true, sparse: true }, authProvider: { type: String, enum: ['local', 'google'], default: 'local' },
  profilePhoto: { type: String, default: '' }, phone: { type: String, default: '', trim: true },
  role: { type: String, enum: ['organizer', 'participant'], default: 'participant' },
  bio: { type: String, default: '', maxlength: 500 }, address: { type: String, default: '', maxlength: 200 },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });
userSchema.pre('save', async function () { if (this.isModified('password')) this.password = await bcrypt.hash(this.password, 12); });
userSchema.methods.comparePassword = function (candidate) { return bcrypt.compare(candidate, this.password); };
module.exports = mongoose.model('User', userSchema);
