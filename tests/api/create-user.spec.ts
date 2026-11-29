import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routers';
import { RandomDataUtil } from '../../utils/dataGenerator';

dotenv.config();

test.describe('FakeStore Users API Tests', () => {
  const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;

  test('POST - Create User @master @regression @api', async ({ request }) => {
    const userPayload = RandomDataUtil.generateUserPayload();
    const response = await request.post(`${BASE_URL}${Routes.CREATE_USER}`, {
      data: userPayload,
    });

    expect(response.status(), 'Creating a user should return HTTP 201.').toBe(201);

    const createdUser = await response.json();
    expect(createdUser.id, 'Created user should have a generated numeric ID.')
      .toEqual(expect.any(Number));
    expect(createdUser.id, 'Generated user ID should be positive.').toBeGreaterThan(0);
  });
});
