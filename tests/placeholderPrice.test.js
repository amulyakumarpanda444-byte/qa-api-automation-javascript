const { createBooking, getBooking } = require("../src/apiClient");
const {
  buildBooking,
  isPlaceholderPrice,
  assertNotPlaceholderPrice
} = require("../src/testData");

describe("Placeholder price detection", () => {
  test("flags 9999 as a placeholder instead of accepting it as a real price", async () => {
    const booking = buildBooking({ totalprice: 9999 });

    const created = await createBooking(booking);
    expect(created.status).toBe(200);
    expect(created.body.bookingid).toEqual(expect.any(Number));

    const fetched = await getBooking(created.body.bookingid);
    expect(fetched.status).toBe(200);

    // Assessment rule: exactly 9999 is a sentinel/no-value placeholder.
    expect(fetched.body.totalprice).toBe(9999);
    expect(isPlaceholderPrice(fetched.body.totalprice)).toBe(true);
    expect(() => assertNotPlaceholderPrice(fetched.body.totalprice))
      .toThrow(/Placeholder price detected/);
  });

  test("does not flag an ordinary price as a placeholder", () => {
    expect(isPlaceholderPrice(450)).toBe(false);
    expect(() => assertNotPlaceholderPrice(450)).not.toThrow();
  });
});
