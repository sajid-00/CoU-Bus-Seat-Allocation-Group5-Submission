// Demo identity only. Use the actual authentication system in the final application.
module.exports = (req, res, next) => {
  req.user = {
    id: req.header('x-user-id') || null,
    role: (req.header('x-role') || 'RIDER').toUpperCase()
  };
  if (!req.user.id) return res.status(401).json({ error: 'Missing x-user-id demo header' });
  next();
};
module.exports.requireAdmin = (req, res, next) => {
  if (req.user?.role !== 'ADMIN') return res.status(403).json({ error: 'Admin access required' });
  next();
};
