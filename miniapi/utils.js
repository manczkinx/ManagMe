const jwt = require('jsonwebtoken');
const SECRET = 'supersecretkey';

function generateToken(user) {
  return jwt.sign({ id: user.id, login: user.login, role: user.role }, SECRET, { expiresIn: '1h' });
}

function verifyToken(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader) return res.sendStatus(403);

  const token = authHeader.split(' ')[1];

  jwt.verify(token, SECRET, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
}

module.exports = { generateToken, verifyToken };
