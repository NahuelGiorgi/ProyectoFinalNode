import { loginService } from '../services/auth.service.js';

export const login = async (req, res) => {
  const { username, password } = req.body;
  try {
    const token = await loginService(username, password);
    if (!token) return res.status(401).json({ error: 'Credenciales incorrectas' });
    res.json({ token: `Bearer ${token}` });
  } catch {
    res.status(500).json({ error: 'Error en autenticación' });
  }
};
