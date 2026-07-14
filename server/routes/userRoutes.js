const router = require('express').Router(); const c = require('../controllers/userController'); const { protect } = require('../middleware/authMiddleware');
router.use(protect); router.put('/profile', c.updateProfile); router.put('/password', c.changePassword); module.exports = router;
