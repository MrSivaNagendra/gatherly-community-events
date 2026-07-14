const { body } = require('express-validator');
exports.registerRules = [body('name').trim().isLength({ min: 2, max: 80 }), body('email').isEmail().normalizeEmail(), body('password').isLength({ min: 8 }).withMessage('Password must contain at least 8 characters'), body('role').optional().isIn(['organizer', 'participant'])];
exports.loginRules = [body('email').isEmail().normalizeEmail(), body('password').notEmpty()];
