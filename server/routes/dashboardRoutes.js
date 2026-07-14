const router = require('express').Router(); const c = require('../controllers/dashboardController'); const { protect, allowRoles } = require('../middleware/authMiddleware');
router.get('/organizer', protect, allowRoles('organizer'), c.organizer); router.get('/participant', protect, allowRoles('participant'), c.participant); module.exports = router;
