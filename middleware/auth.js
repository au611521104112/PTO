export function ensureAuth(req, res, next) {
  if (req.session.user) return next();
  req.flash('error', 'Please log in');
  return res.redirect('/auth/login');
}

export function ensureRole(role) {
  return (req, res, next) => {
    if (req.session.user && req.session.user.role === role) return next();
    return res.status(403).send('Forbidden');
  }
}
