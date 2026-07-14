const Event = require('../models/Event');
const Registration = require('../models/Registration');
const Notification = require('../models/Notification');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const ensureDates = (body) => {
  const start = new Date(body.startDate), end = new Date(body.endDate), deadline = new Date(body.registrationDeadline);
  if (end <= start) throw new ApiError(400, 'End date must be after start date');
  if (deadline > start) throw new ApiError(400, 'Registration deadline must be before the event');
};
exports.listEvents = asyncHandler(async (req, res) => {
  const { search, category, location, organizer, status = 'published', startDate, endDate, sort = 'date-ascending', page = 1, limit = 12 } = req.query;
  const filter = { status };
  if (search) filter.$text = { $search: search }; if (category) filter.category = category; if (organizer) filter.organizer = organizer;
  if (location) filter.location = { $regex: location, $options: 'i' };
  if (startDate || endDate) filter.startDate = { ...(startDate && { $gte: new Date(startDate) }), ...(endDate && { $lte: new Date(endDate) }) };
  const sorts = { newest: '-createdAt', popular: '-registrationCount', 'highest-rated': '-averageRating', 'date-ascending': 'startDate', 'date-descending': '-startDate' };
  const skip = (Number(page) - 1) * Number(limit); const total = await Event.countDocuments(filter);
  const events = await Event.find(filter).populate('organizer', 'name profilePhoto').sort(sorts[sort] || 'startDate').skip(skip).limit(Number(limit));
  res.json({ success: true, events, pagination: { page: Number(page), pages: Math.ceil(total / Number(limit)), total } });
});
exports.getEvent = asyncHandler(async (req, res) => {
  const event = await Event.findById(req.params.id).populate('organizer', 'name email profilePhoto bio');
  if (!event) throw new ApiError(404, 'Event not found'); res.json({ success: true, event });
});
exports.createEvent = asyncHandler(async (req, res) => { ensureDates(req.body); const event = await Event.create({ ...req.body, organizer: req.user._id }); res.status(201).json({ success: true, event }); });
exports.updateEvent = asyncHandler(async (req, res) => {
  const event = await Event.findById(req.params.id); if (!event) throw new ApiError(404, 'Event not found');
  if (!event.organizer.equals(req.user._id)) throw new ApiError(403, 'Only the event organizer can edit this event');
  if (req.body.startDate || req.body.endDate || req.body.registrationDeadline) ensureDates({ ...event.toObject(), ...req.body });
  Object.assign(event, req.body); await event.save();
  const registrations = await Registration.find({ event: event._id, status: 'registered' }).select('participant');
  if (registrations.length) await Notification.insertMany(registrations.map((r) => ({ recipient: r.participant, event: event._id, type: 'event_update', title: 'Event updated', message: `${event.title} details have changed.`, link: `/events/${event._id}` })));
  res.json({ success: true, event });
});
exports.cancelEvent = asyncHandler(async (req, res) => {
  const event = await Event.findById(req.params.id); if (!event) throw new ApiError(404, 'Event not found');
  if (!event.organizer.equals(req.user._id)) throw new ApiError(403, 'Only the event organizer can cancel this event');
  event.status = 'cancelled'; await event.save();
  const registrations = await Registration.find({ event: event._id, status: 'registered' }).select('participant');
  await Notification.insertMany(registrations.map((r) => ({ recipient: r.participant, event: event._id, type: 'event_cancelled', title: 'Event cancelled', message: `${event.title} has been cancelled.`, link: `/events/${event._id}` })));
  res.json({ success: true, event });
});
exports.deleteEvent = asyncHandler(async (req, res) => {
  const event = await Event.findById(req.params.id); if (!event) throw new ApiError(404, 'Event not found');
  if (!event.organizer.equals(req.user._id)) throw new ApiError(403, 'Only the event organizer can delete this event');
  if (event.registrationCount > 0) throw new ApiError(400, 'Cancel events with registrations instead of deleting them');
  await event.deleteOne(); res.json({ success: true, message: 'Event deleted' });
});
exports.myEvents = asyncHandler(async (req, res) => { const events = await Event.find({ organizer: req.user._id }).sort('-createdAt'); res.json({ success: true, events }); });
