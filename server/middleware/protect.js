import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { fail } from './errors.js';

export default async function protect(req, res, next) {
  const match = /^Bearer (\S+)$/i.exec(req.get('Authorization') || '');
  if (!match) fail(401, 'Please sign in.');
  let claims;
  try {
    claims = jwt.verify(match[1], process.env.JWT_SECRET, { algorithms: ['HS256'] });
  } catch {
    fail(401, 'Your session is invalid or expired.');
  }
  const user = await User.findById(claims.sub).select('_id');
  if (!user) fail(401, 'This account is unavailable.');
  req.owner = user._id;
  next();
}
