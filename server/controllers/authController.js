const bcrypt = require('bcryptjs');
const db = require('../config/database');
const { signToken } = require('../middleware/auth');

async function login(req, res) {
  try {
    const { email, password, role } = req.body;
    if (!email || !password || !role) {
      return res.status(400).json({ error: 'Email, mot de passe et rôle requis.' });
    }
    const [rows] = await db.query(
      'SELECT id, external_id, email, password_hash, full_name, role FROM users WHERE email = ? AND role = ? AND is_active = 1',
      [email, role]
    );
    const user = rows[0];
    if (!user) {
      return res.status(401).json({ error: 'Email ou rôle incorrect.' });
    }
    const ok = await bcrypt.compare(password, user.password_hash);
    if (!ok) {
      return res.status(401).json({ error: 'Mot de passe incorrect.' });
    }
    const token = signToken({
      id: user.id,
      external_id: user.external_id,
      email: user.email,
      full_name: user.full_name,
      role: user.role,
    });
    res.json({
      user: {
        id: user.id,
        external_id: user.external_id,
        email: user.email,
        name: user.full_name,
        role: user.role,
      },
      token,
    });
  } catch (e) {
    console.error('login', e);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
}

async function me(req, res) {
  try {
    const [rows] = await db.query(
      'SELECT id, external_id, email, full_name, role FROM users WHERE id = ?',
      [req.user.id]
    );
    const user = rows[0];
    if (!user) return res.status(404).json({ error: 'Utilisateur introuvable.' });
    res.json({
      id: user.id,
      external_id: user.external_id,
      email: user.email,
      name: user.full_name,
      role: user.role,
    });
  } catch (e) {
    console.error('me', e);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
}

module.exports = { login, me };
