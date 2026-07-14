const jwt = require('jsonwebtoken');
const User = require('../models/User');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const { OAuth2Client } = require('google-auth-library');
const { sendWelcomeEmail } = require('../services/emailService');
const signToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });
const sendAuth = (res, user, status = 200) => {
  const token = signToken(user._id);
  const production = process.env.NODE_ENV === 'production';
  res.cookie('token', token, { httpOnly: true, sameSite: production ? 'none' : 'lax', secure: production, maxAge: 7 * 24 * 60 * 60 * 1000 });
  res.status(status).json({ success: true, user: { id: user._id, name: user.name, email: user.email, role: user.role, profilePhoto: user.profilePhoto, phone: user.phone, bio: user.bio, address: user.address } });
};
exports.register = asyncHandler(async (req, res) => {
  const { name, email, password, role } = req.body;
  if (await User.exists({ email: email.toLowerCase() })) throw new ApiError(409, 'Email is already registered');
  const user = await User.create({ name, email, password, role }); await sendWelcomeEmail(user); sendAuth(res, user, 201);
});
exports.login = asyncHandler(async (req, res) => {
  const user = await User.findOne({ email: req.body.email.toLowerCase() }).select('+password');
  if (!user || !(await user.comparePassword(req.body.password))) throw new ApiError(401, 'Incorrect email or password');
  sendAuth(res, user);
});
exports.logout = (_req, res) => { res.clearCookie('token'); res.json({ success: true, message: 'Logged out' }); };
exports.me = (req, res) => res.json({ success: true, user: req.user });
exports.google = asyncHandler(async (req, res) => {
  if (!process.env.GOOGLE_CLIENT_ID) throw new ApiError(503, 'Google Sign-In is not configured yet');
  const ticket = await new OAuth2Client().verifyIdToken({ idToken: req.body.credential, audience: process.env.GOOGLE_CLIENT_ID });
  const payload = ticket.getPayload();
  if (!payload?.email_verified) throw new ApiError(401, 'Google email is not verified');
  let user = await User.findOne({ $or: [{ googleId: payload.sub }, { email: payload.email.toLowerCase() }] }).select('+password'); const isNew = !user;
  if (!user) user = await User.create({ name: payload.name, email: payload.email, password: require('crypto').randomBytes(24).toString('hex'), role: req.body.role === 'organizer' ? 'organizer' : 'participant', googleId: payload.sub, authProvider: 'google', profilePhoto: payload.picture || '' });
  else { user.googleId = user.googleId || payload.sub; user.profilePhoto = user.profilePhoto || payload.picture || ''; await user.save(); }
  if (isNew) await sendWelcomeEmail(user); sendAuth(res, user);
});
