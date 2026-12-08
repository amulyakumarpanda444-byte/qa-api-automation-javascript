const { createBooking, getBooking } = require("../src/apiClient");
const { buildBooking, calculateTotalPrice, nightsBetween } = require("../src/testData");

describe("Booking price calculation", () => {
  test("calculates the total independently and verifies the stored decimal price (89.95 x 4)", async () => {
    const checkin = "2027-03-01";
    const checkout = "2027-03-05";
    const nightlyRate = 89.95;

    const nights = nightsBetween(checkin, checkout);
    const expectedTotal = calculateTotalPrice(nightlyRate, checkin, checkout);

    expect(nights).toBe(4);
    expect(expectedTotal).toBe(359.8);

    const booking = buildBooking({
      totalprice: expectedTotal,
      bookingdates: { checkin, checkout }
    });

    const created = await createBooking(booking);
    expect(created.status).toBe(200);
    expect(created.body.bookingid).toEqual(expect.any(Number));

    const fetched = await getBooking(created.body.bookingid);
    expect(fetched.status).toBe(200);

    expect(fetched.body.totalprice).toBe(expectedTotal);
    expect(typeof fetched.body.totalprice).toBe("number");
  });
});
