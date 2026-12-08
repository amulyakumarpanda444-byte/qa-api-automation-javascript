const { authenticate, createBooking, patchBooking } = require("../src/apiClient");
const { buildBooking } = require("../src/testData");

describe("Authentication", () => {
  test("POST /auth returns a non-empty token for valid credentials", async () => {
    const response = await authenticate();

    expect(response.status).toBe(200);
    expect(response.body).toEqual(expect.objectContaining({
      token: expect.any(String)
    }));
    expect(response.body.token.trim().length).toBeGreaterThan(0);
  });

  test("PATCH /booking/{id} is rejected when no token is supplied", async () => {
    // Create fresh test data so this test can run independently.
    const created = await createBooking(buildBooking());
    expect(created.status).toBe(200);
    expect(created.body.bookingid).toEqual(expect.any(Number));

    const response = await patchBooking(
      created.body.bookingid,
      { firstname: "UnauthorizedUpdate" }
    );

    expect(response.status).toBe(403);
  });
});
