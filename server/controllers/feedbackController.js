const Event = require('../models/Event');
const Feedback = require('../models/Feedback');
const Registration = require('../models/Registration');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
exports.create = asyncHandler(async (req, res) => {
  const event = await Event.findById(req.params.eventId); if (!event) throw new ApiError(404, 'Event not found');
  if (event.endDate > new Date() && event.status !== 'completed') throw new ApiError(400, 'Feedback is available after the event');
  const attended = await Registration.exists({ event: event._id, participant: req.user._id, attendance: 'present' });
  if (!attended) throw new ApiError(403, 'Only attendees can submit feedback');
  const feedback = await Feedback.create({ event: event._id, participant: req.user._id, rating: req.body.rating, comment: req.body.comment });
  const stats = await Feedback.aggregate([{ $match: { event: event._id, isVisible: true } }, { $group: { _id: null, average: { $avg: '$rating' }, count: { $sum: 1 } } }]);
  event.averageRating = stats[0]?.average || 0; event.ratingCount = stats[0]?.count || 0; await event.save();
  res.status(201).json({ success: true, feedback });
});
exports.list = asyncHandler(async (req, res) => { const feedback = await Feedback.find({ event: req.params.eventId, isVisible: true }).populate('participant', 'name profilePhoto').sort('-createdAt'); res.json({ success: true, feedback }); });
