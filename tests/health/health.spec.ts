import { test, expect } from '../../src/fixtures';

test.describe('Health Check', () => {
  test('GET /ping returns 201 when API is up', async ({ bookingClient }) => {
    const response = await bookingClient.ping();
    expect(response.status()).toBe(201);
  });
});
