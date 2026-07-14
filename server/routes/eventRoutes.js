const router = require('express').Router(); const c = require('../controllers/eventController'); const r = require('../controllers/registrationController'); const f = require('../controllers/feedbackController'); const { protect, allowRoles } = require('../middleware/authMiddleware');
router.get('/', c.listEvents); router.get('/mine', protect, allowRoles('organizer'), c.myEvents); router.get('/:id', c.getEvent);
router.post('/', protect, allowRoles('organizer'), c.createEvent); router.put('/:id', protect, allowRoles('organizer'), c.updateEvent); router.delete('/:id', protect, allowRoles('organizer'), c.deleteEvent); router.patch('/:id/cancel', protect, allowRoles('organizer'), c.cancelEvent);
router.post('/:eventId/register', protect, allowRoles('participant'), r.register); router.delete('/:eventId/register', protect, allowRoles('participant'), r.cancel); router.get('/:eventId/attendees', protect, allowRoles('organizer'), r.attendees);
router.get('/:eventId/feedback', f.list); router.post('/:eventId/feedback', protect, allowRoles('participant'), f.create);
module.exports = router;
