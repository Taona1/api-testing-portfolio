import { test, expect } from '../../src/fixtures';
import { Booking } from '../../src/types/booking.types';

const bookingPayload: Booking = {
  firstname: 'Delete',
  lastname: 'Me',
  totalprice: 100,
  depositpaid: false,
  bookingdates: {
    checkin: '2024-03-01',
    checkout: '2024-03-05',
  },
};

test.describe('DELETE /booking/:id', () => {
  test('deletes a booking and confirms it no longer exists', async ({
    bookingClient,
    authToken,
  }) => {
    const createResponse = await bookingClient.createBooking(bookingPayload);
    const { bookingid } = await createResponse.json();

    const deleteResponse = await bookingClient.deleteBooking(bookingid, authToken);
    expect(deleteResponse.status()).toBe(201);

    const getResponse = await bookingClient.getBookingById(bookingid);
    expect(getResponse.status()).toBe(404);
  });

  test('returns 403 when deleting without auth token', async ({
    bookingClient,
    createdBookingId,
  }) => {
    const response = await bookingClient.deleteBooking(createdBookingId, 'bad-token');
    expect(response.status()).toBe(403);
  });
});
