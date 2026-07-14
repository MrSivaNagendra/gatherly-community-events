const jwt = require('jsonwebtoken');
const User = require('../models/User');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const protect = asyncHandler(async (req, _res, next) => {
  const bearer = req.headers.authorization?.startsWith('Bearer ') ? req.headers.authorization.split(' ')[1] : null;
  const token = req.cookies.token || bearer;
  if (!token) throw new ApiError(401, 'Please log in to continue');
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  const user = await User.findById(decoded.id).select('-password');
  if (!user || !user.isActive) throw new ApiError(401, 'Account is unavailable');
  req.user = user; next();
});
const allowRoles = (...roles) => (req, _res, next) => roles.includes(req.user.role) ? next() : next(new ApiError(403, 'You do not have permission for this action'));
module.exports = { protect, allowRoles };
