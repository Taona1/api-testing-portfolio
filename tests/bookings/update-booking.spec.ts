import { test, expect, baseBooking } from '../../src/fixtures';

test.describe('PUT /booking/:id — Full Update', () => {
  test('updates all booking fields and returns updated booking', async ({
    bookingClient,
    authToken,
    createdBookingId,
  }) => {
    const updated = {
      ...baseBooking,
      firstname: 'Sarah',
      lastname: 'Connor',
      totalprice: 250,
    };

    const response = await bookingClient.updateBooking(createdBookingId, updated, authToken);

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.firstname).toBe('Sarah');
    expect(body.lastname).toBe('Connor');
    expect(body.totalprice).toBe(250);
  });

  test('returns 403 when updating without auth token', async ({
    bookingClient,
    createdBookingId,
  }) => {
    const response = await bookingClient.updateBooking(createdBookingId, baseBooking, 'invalid-token');
    expect(response.status()).toBe(403);
  });
});

test.describe('PATCH /booking/:id — Partial Update', () => {
  test('updates only specified fields and preserves the rest', async ({
    bookingClient,
    authToken,
    createdBookingId,
  }) => {
    const response = await bookingClient.partialUpdateBooking(
      createdBookingId,
      { firstname: 'UpdatedName', totalprice: 999 },
      authToken
    );

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.firstname).toBe('UpdatedName');
    expect(body.totalprice).toBe(999);
    expect(body.lastname).toBe(baseBooking.lastname);
  });
});
