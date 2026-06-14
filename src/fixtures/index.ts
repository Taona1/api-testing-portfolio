import { test as base } from '@playwright/test';
import { BookingClient } from '../clients/BookingClient';
import { Booking } from '../types/booking.types';

interface ApiFixtures {
  bookingClient: BookingClient;
  authToken: string;
  createdBookingId: number;
}

const baseBooking: Booking = {
  firstname: 'James',
  lastname: 'Brown',
  totalprice: 150,
  depositpaid: true,
  bookingdates: {
    checkin: '2024-01-01',
    checkout: '2024-01-07',
  },
  additionalneeds: 'Breakfast',
};

export const test = base.extend<ApiFixtures>({
  bookingClient: async ({ request }, use) => {
    await use(new BookingClient(request));
  },

  authToken: async ({ request }, use) => {
    const client = new BookingClient(request);
    const response = await client.getToken('admin', 'password123');
    const body = await response.json();
    await use(body.token);
  },

  createdBookingId: async ({ request }, use) => {
    const client = new BookingClient(request);
    const response = await client.createBooking(baseBooking);
    const body = await response.json();
    await use(body.bookingid);
  },
});

export { expect } from '@playwright/test';
export { baseBooking };
