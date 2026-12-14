const jwt = require('jsonwebtoken');
const env = require('../config/env');

exports.signToken = (payload) =>
  jwt.sign(payload, env.jwtSecret, { expiresIn: env.jwtExpiresIn });

exports.verifyToken = (token) => jwt.verify(token, env.jwtSecret);
