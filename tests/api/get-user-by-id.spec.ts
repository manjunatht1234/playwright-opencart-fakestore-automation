import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routers';

dotenv.config();

test.describe('FakeStore Users API Tests', () => {
  const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
  const USER_ID = Number(process.env.USER_ID ?? 1);

  test('GET - User by ID @e2e @api', async ({ request }) => {
    if (!Number.isInteger(USER_ID) || USER_ID <= 0) {
      throw new Error('USER_ID must be a positive integer.');
    }

    const userRoute = Routes.GET_USER_BY_ID.replace('{id}', String(USER_ID));
    const response = await request.get(`${BASE_URL}${userRoute}`);

    expect(response.status(), 'Getting a user by ID should return HTTP 200.').toBe(200);

    const user = await response.json();
    expect(user, 'User response should include a numeric ID.')
      .toEqual(expect.objectContaining({ id: expect.any(Number) }));
    expect(user.id, 'Returned user ID should match the requested ID.').toBe(USER_ID);
  });
});
