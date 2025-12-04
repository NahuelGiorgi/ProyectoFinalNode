import bcrypt from 'bcryptjs';

const users = [
  {
    id: '1',
    username: 'admin',
    password: bcrypt.hashSync('1234', 8),
  },
];

const findByCredentials = (username, password) => {
  const user = users.find(u => u.username === username);
  if (!user) return null;
  if (!bcrypt.compareSync(password, user.password)) return null;

  const { password: _pw, ...userData } = user;
  return userData;
};

export default { findByCredentials };
