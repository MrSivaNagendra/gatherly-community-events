const router = require('express').Router(); const controller = require('../controllers/reportController'); const { protect } = require('../middleware/authMiddleware');
router.use(protect); router.post('/', controller.create); router.get('/mine', controller.mine); module.exports = router;
