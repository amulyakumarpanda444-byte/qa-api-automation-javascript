function buildBooking(overrides = {}) {
  return {
    firstname: "Amulya",
    lastname: "Panda",
    totalprice: 450,
    depositpaid: true,
    bookingdates: {
      checkin: "2027-01-01",
      checkout: "2027-01-05"
    },
    additionalneeds: "Breakfast",
    ...overrides
  };
}

function nightsBetween(checkin, checkout) {
  const start = Date.parse(`${checkin}T00:00:00Z`);
  const end = Date.parse(`${checkout}T00:00:00Z`);

  if (!Number.isFinite(start) || !Number.isFinite(end) || end <= start) {
    throw new Error("Checkout must be a valid date after check-in.");
  }

  return (end - start) / (24 * 60 * 60 * 1000);
}

// Convert the nightly rate to integer cents before multiplying to avoid
// binary floating-point multiplication errors (for example, 89.95 * 4).
function calculateTotalPrice(nightlyRate, checkin, checkout) {
  if (typeof nightlyRate !== "number" || !Number.isFinite(nightlyRate) || nightlyRate < 0) {
    throw new Error("Nightly rate must be a non-negative finite number.");
  }

  const nights = nightsBetween(checkin, checkout);
  const rateInCents = Math.round((nightlyRate + Number.EPSILON) * 100);
  const totalInCents = rateInCents * nights;

  return Number((totalInCents / 100).toFixed(2));
}

function isPlaceholderPrice(price) {
  return price === 9999;
}

function assertNotPlaceholderPrice(price) {
  if (isPlaceholderPrice(price)) {
    throw new Error("Placeholder price detected: 9999 is not accepted as a real booking price.");
  }
}

module.exports = {
  buildBooking,
  nightsBetween,
  calculateTotalPrice,
  isPlaceholderPrice,
  assertNotPlaceholderPrice
};
