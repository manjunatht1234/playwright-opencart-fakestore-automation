import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routers';

dotenv.config();

test.describe('FakeStore Authentication API Tests', () => {
  const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;

  test('POST - Invalid Login @master @regression @api', async ({ request }) => {
    const response = await request.post(`${BASE_URL}${Routes.AUTH_LOGIN}`, {
      data: {
        username: 'invalid_user',
        password: 'invalid_password',
      },
    });

    expect(response.status(), 'Invalid login should return HTTP 401.').toBe(401);

    const errorMessage = await response.text();
    expect(errorMessage, 'Invalid login should return the expected authentication error.')
      .toBe('username or password is incorrect');
  });
});
