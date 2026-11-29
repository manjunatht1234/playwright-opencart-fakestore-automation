import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routers';
import { RandomDataUtil } from '../../utils/dataGenerator';

dotenv.config();

test.describe('FakeStore Users API Tests', () => {
  const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
  const USER_ID = Number(process.env.USER_ID ?? 1);

  test('PUT - Update User @master @regression @api', async ({ request }) => {
    if (!Number.isInteger(USER_ID) || USER_ID <= 0) {
      throw new Error('USER_ID must be a positive integer.');
    }

    const updatedUserPayload = RandomDataUtil.generateUserUpdatePayload();
    const updateRoute = Routes.UPDATE_USER.replace('{id}', String(USER_ID));
    const response = await request.put(`${BASE_URL}${updateRoute}`, {
      data: updatedUserPayload,
    });

    expect(response.status(), 'Updating a user should return HTTP 200.').toBe(200);

    const updatedUser = await response.json();
    expect(updatedUser, 'Response should contain the requested user updates.')
      .toMatchObject(updatedUserPayload);
  });
});
