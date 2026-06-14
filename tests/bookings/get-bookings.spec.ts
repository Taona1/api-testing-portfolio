import { test, expect } from '../../src/fixtures';

test.describe('GET Bookings', () => {
  test('GET /booking returns a list of booking IDs', async ({ bookingClient }) => {
    const response = await bookingClient.getAllBookings();

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(Array.isArray(body)).toBe(true);
    expect(body.length).toBeGreaterThan(0);
    expect(body[0]).toHaveProperty('bookingid');
  });

  test('GET /booking/:id returns booking details for a valid ID', async ({
    bookingClient,
    createdBookingId,
  }) => {
    const response = await bookingClient.getBookingById(createdBookingId);

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body).toHaveProperty('firstname');
    expect(body).toHaveProperty('lastname');
    expect(body).toHaveProperty('totalprice');
    expect(body).toHaveProperty('depositpaid');
    expect(body).toHaveProperty('bookingdates');
    expect(body.bookingdates).toHaveProperty('checkin');
    expect(body.bookingdates).toHaveProperty('checkout');
  });

  test('GET /booking/:id returns 404 for a non-existent ID', async ({ bookingClient }) => {
    const response = await bookingClient.getBookingById(999999999);
    expect(response.status()).toBe(404);
  });
});
