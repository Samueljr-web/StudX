const isEmail = (v) =>
  typeof v === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

const registerRules = (b) => {
  const errors = [];
  if (!b.name || String(b.name).trim().length < 2)
    errors.push('name is required (min 2 characters)');
  if (!isEmail(b.email)) errors.push('a valid email is required');
  if (!b.password || String(b.password).length < 6)
    errors.push('password must be at least 6 characters');
  if (!['provider', 'student'].includes(b.role))
    errors.push("role must be 'provider' or 'student'");
  return errors;
};

const loginRules = (b) => {
  const errors = [];
  if (!isEmail(b.email)) errors.push('a valid email is required');
  if (!b.password) errors.push('password is required');
  if (b.role && !['provider', 'student'].includes(b.role))
    errors.push("role must be 'provider' or 'student'");
  return errors;
};

module.exports = { registerRules, loginRules };
