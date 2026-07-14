const Event = require('../models/Event');
const Registration = require('../models/Registration');
const Feedback = require('../models/Feedback');
const asyncHandler = require('../utils/asyncHandler');
exports.organizer = asyncHandler(async (req, res) => {
  const events = await Event.find({ organizer: req.user._id }); const ids = events.map((e) => e._id);
  const registrations = await Registration.countDocuments({ event: { $in: ids }, status: 'registered' });
  const recentFeedback = await Feedback.find({ event: { $in: ids } }).populate('participant', 'name').populate('event', 'title').sort('-createdAt').limit(5);
  res.json({ success: true, stats: { totalEvents: events.length, activeEvents: events.filter((e) => ['published', 'ongoing'].includes(e.status)).length, totalRegistrations: registrations, averageRating: events.length ? events.reduce((s, e) => s + e.averageRating, 0) / events.length : 0 }, events, recentFeedback });
});
exports.participant = asyncHandler(async (req, res) => {
  const registrations = await Registration.find({ participant: req.user._id }).populate('event').sort('-createdAt'); const now = new Date();
  res.json({ success: true, stats: { totalRegistrations: registrations.filter((r) => r.status === 'registered').length, upcoming: registrations.filter((r) => r.status === 'registered' && r.event?.startDate > now).length, attended: registrations.filter((r) => r.attendance === 'present').length }, registrations });
});
