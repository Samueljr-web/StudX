const mongoose = require('mongoose');

// A phone number: optional leading +, then digits/spaces/hyphens only,
// with at least 7 actual digits. Rejects anything containing letters.
const isPhone = (v) => {
  if (typeof v !== 'string') return false;
  const trimmed = v.trim();
  if (!/^\+?[0-9\s-]+$/.test(trimmed)) return false;
  const digits = trimmed.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15;
};

const createBookingRules = (b) => {
  const errors = [];

  if (!b.tripId || !mongoose.isValidObjectId(b.tripId))
    errors.push('a valid tripId is required');

  if (
    typeof b.passengerName !== 'string' ||
    b.passengerName.trim().length < 2
  )
    errors.push('passengerName is required (min 2 characters)');

  if (!isPhone(b.phone))
    errors.push('phone must be a valid phone number (digits only, 7–15 digits)');

  if (!isPhone(b.emergencyContact))
    errors.push(
      'emergencyContact must be a valid phone number (digits only, 7–15 digits)'
    );

  if (
    b.seats != null &&
    (typeof b.seats !== 'number' ||
      !Number.isInteger(b.seats) ||
      b.seats < 1)
  )
    errors.push('seats must be a whole number of at least 1');

  return errors;
};

module.exports = { createBookingRules };
