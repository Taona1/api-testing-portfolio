import { test, expect } from '../../src/fixtures';

test.describe('Authentication', () => {
  test('POST /auth returns token with valid credentials', async ({ bookingClient }) => {
    const response = await bookingClient.getToken('admin', 'password123');

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.token).toBeDefined();
    expect(typeof body.token).toBe('string');
    expect(body.token.length).toBeGreaterThan(0);
  });

  test('POST /auth returns error with invalid credentials', async ({ bookingClient }) => {
    const response = await bookingClient.getToken('wrong_user', 'wrong_pass');

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.reason).toBe('Bad credentials');
    expect(body.token).toBeUndefined();
  });
});
