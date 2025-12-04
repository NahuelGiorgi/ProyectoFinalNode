import UserModel from '../models/user.model.js';
import jwt from 'jsonwebtoken';

const SECRET = process.env.JWT_SECRET || 'mi-clave-supersecreta';

export const loginService = async (username, password) => {
  const user = UserModel.findByCredentials(username, password);
  if (!user) return null;
  const token = jwt.sign({ id: user.id, username: user.username }, SECRET, { expiresIn: '1h' });
  return token;
};
