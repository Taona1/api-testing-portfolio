import { test, expect, baseBooking } from '../../src/fixtures';

test.describe('POST /booking — Create Booking', () => {
  test('creates a booking and returns booking ID with full details', async ({ bookingClient }) => {
    const response = await bookingClient.createBooking(baseBooking);

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.bookingid).toBeDefined();
    expect(typeof body.bookingid).toBe('number');
    expect(body.booking.firstname).toBe(baseBooking.firstname);
    expect(body.booking.lastname).toBe(baseBooking.lastname);
    expect(body.booking.totalprice).toBe(baseBooking.totalprice);
    expect(body.booking.depositpaid).toBe(baseBooking.depositpaid);
    expect(body.booking.bookingdates.checkin).toBe(baseBooking.bookingdates.checkin);
    expect(body.booking.bookingdates.checkout).toBe(baseBooking.bookingdates.checkout);
    expect(body.booking.additionalneeds).toBe(baseBooking.additionalneeds);
  });

  test('creates a booking without optional additionalneeds field', async ({ bookingClient }) => {
    const { additionalneeds, ...bookingWithoutNeeds } = baseBooking;

    const response = await bookingClient.createBooking(bookingWithoutNeeds as any);

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.bookingid).toBeDefined();
    expect(body.booking.firstname).toBe(baseBooking.firstname);
  });
});
