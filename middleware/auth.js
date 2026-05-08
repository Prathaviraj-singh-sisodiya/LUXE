function requireAuth(req, res, next) {
  if (req.session && req.session.userId) return next();
  req.flash('error', 'Please sign in to continue.');
  res.redirect('/auth/signin?redirect=' + encodeURIComponent(req.originalUrl));
}

function redirectIfAuth(req, res, next) {
  if (req.session && req.session.userId) return res.redirect('/');
  next();
}

module.exports = { requireAuth, redirectIfAuth };
