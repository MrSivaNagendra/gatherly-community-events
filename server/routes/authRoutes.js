const router = require('express').Router();
const controller = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');
const validate = require('../middleware/validationMiddleware');
const { registerRules, loginRules } = require('../validations/authValidation');
router.post('/register', registerRules, validate, controller.register); router.post('/login', loginRules, validate, controller.login);
router.post('/google', controller.google);
router.post('/logout', controller.logout); router.get('/me', protect, controller.me);
module.exports = router;
