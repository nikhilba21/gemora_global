const bcrypt = require('bcryptjs');
const { Role } = require('@prisma/client');
const prisma = require('../config/prisma');
const { signToken } = require('../utils/jwt');

async function register(req, res) {
  const { fullName, email, password, role, country, companyName, whatsappNumber } = req.body;
  const exists = await prisma.user.findUnique({ where: { email } });
  if (exists) {
    return res.status(400).json({ message: 'Email already registered' });
  }

  const hashed = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({
    data: {
      fullName,
      email,
      password: hashed,
      role: role && Object.values(Role).includes(role) ? role : Role.RETAIL_BUYER,
      country,
      companyName,
      whatsappNumber
    }
  });

  const token = signToken({ id: user.id, role: user.role, email: user.email });
  return res.status(201).json({ token, user: { id: user.id, fullName: user.fullName, email: user.email, role: user.role } });
}

async function login(req, res) {
  const { email, password } = req.body;
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.status(401).json({ message: 'Invalid credentials' });

  const token = signToken({ id: user.id, role: user.role, email: user.email });
  return res.json({ token, user: { id: user.id, fullName: user.fullName, email: user.email, role: user.role } });
}

module.exports = { register, login };
