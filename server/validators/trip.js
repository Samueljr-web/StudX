const isFiniteNumber = (v) => typeof v === 'number' && Number.isFinite(v);

const createTripRules = (b) => {
  const errors = [];

  if (typeof b.from !== 'string' || b.from.trim() === '')
    errors.push('from (departure location) is required');

  if (typeof b.to !== 'string' || b.to.trim() === '')
    errors.push('to (destination) is required');

  if (!isFiniteNumber(b.pricePerSeat) || b.pricePerSeat < 0)
    errors.push('pricePerSeat must be a non-negative number');

  if (
    !isFiniteNumber(b.totalSeats) ||
    !Number.isInteger(b.totalSeats) ||
    b.totalSeats < 1
  )
    errors.push('totalSeats must be a whole number of at least 1');

  if (!b.departureDate || Number.isNaN(Date.parse(b.departureDate)))
    errors.push('departureDate must be a valid date');

  return errors;
};

module.exports = { createTripRules };
