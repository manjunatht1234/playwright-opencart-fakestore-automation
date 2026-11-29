import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routers';

dotenv.config();

test.describe('FakeStore Users API Tests', () => {
  const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;

  test('GET - All Users @master @sanity @api', async ({ request }) => {
    const response = await request.get(`${BASE_URL}${Routes.GET_ALL_USERS}`);

    expect(response.status(), 'Getting all users should return HTTP 200.').toBe(200);

    const users = await response.json();
    expect(Array.isArray(users), 'Users response should be an array.').toBe(true);
    expect(users.length, 'Users response should contain at least one user.').toBeGreaterThan(0);
  });
});
