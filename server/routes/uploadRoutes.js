const router = require('express').Router();
const controller = require('../controllers/uploadController');
const { protect, allowRoles } = require('../middleware/authMiddleware');
const { eventBannerUpload, profilePhotoUpload } = require('../middleware/uploadMiddleware');

router.post('/event-banner', protect, allowRoles('organizer'), eventBannerUpload, controller.eventBanner);
router.post('/profile-photo', protect, profilePhotoUpload, controller.profilePhoto);
module.exports = router;
