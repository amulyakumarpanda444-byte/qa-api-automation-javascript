const { createBooking, getBooking } = require("../src/apiClient");
const { buildBooking } = require("../src/testData");

describe("Booking create and read", () => {
  test("creates a booking and reads back every field with exact values and types", async () => {
    const booking = buildBooking({
      firstname: "Amulya",
      lastname: "Automation",
      totalprice: 1250.75,
      depositpaid: false,
      bookingdates: {
        checkin: "2027-02-10",
        checkout: "2027-02-13"
      },
      additionalneeds: "Airport transfer"
    });

    const created = await createBooking(booking);
    expect(created.status).toBe(200);
    expect(created.body.bookingid).toEqual(expect.any(Number));

    const fetched = await getBooking(created.body.bookingid);
    expect(fetched.status).toBe(200);

    const actual = fetched.body;
    expect(actual.firstname).toBe(booking.firstname);
    expect(actual.lastname).toBe(booking.lastname);
    expect(actual.totalprice).toBe(booking.totalprice);
    expect(typeof actual.totalprice).toBe("number");
    expect(actual.depositpaid).toBe(booking.depositpaid);
    expect(typeof actual.depositpaid).toBe("boolean");
    expect(actual.bookingdates.checkin).toBe(booking.bookingdates.checkin);
    expect(actual.bookingdates.checkout).toBe(booking.bookingdates.checkout);
    expect(actual.additionalneeds).toBe(booking.additionalneeds);
  });
});
