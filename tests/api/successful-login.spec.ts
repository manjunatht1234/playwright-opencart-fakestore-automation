import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routers';

const envFile = dotenv.config().parsed ?? {};

test.describe('FakeStore Authentication API Tests', () => {
  const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
  const USERNAME = process.env.FAKESTORE_USERNAME || envFile.USERNAME;
  const PASSWORD = process.env.FAKESTORE_PASSWORD || envFile.PASSWORD;

  test('POST - Successful Login @master @sanity @api', async ({ request }) => {
    if (!USERNAME || !PASSWORD) {
      throw new Error('USERNAME and PASSWORD must be set in the environment.');
    }

    const response = await request.post(`${BASE_URL}${Routes.AUTH_LOGIN}`, {
      data: { username: USERNAME, password: PASSWORD },
    });

    expect(response.status(), 'Login should return HTTP 201.').toBe(201);

    const responseBody = await response.json();
    expect(responseBody, 'Login response should include a token.').toEqual(
      expect.objectContaining({ token: expect.any(String) }),
    );
    expect(responseBody.token.trim(), 'Authentication token should not be empty.').toBeTruthy();
  });
});
