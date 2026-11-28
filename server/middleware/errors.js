export function fail(status, message) {
  throw Object.assign(new Error(message), { status });
}

export function errors(err, req, res, next) {
  if (res.headersSent) return next(err);
  if (err.name === 'VersionError') return res.status(409).json({ message: 'Your workspace changed. Please retry.' });
  if (err.code === 11000) return res.status(400).json({ message: 'Email already registered.' });
  if (err.name === 'ValidationError' || err.name === 'CastError') {
    return res.status(400).json({ message: err.message });
  }
  const status = err.status || 500;
  return res.status(status).json({ message: status >= 500 ? 'Unexpected server error.' : err.message });
}
