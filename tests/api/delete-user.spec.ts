import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routers';

dotenv.config();

test.describe('FakeStore Users API Tests', () => {
  const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
  const USER_ID = Number(process.env.USER_ID ?? 1);

  test('DELETE - Delete User @master @regression @api', async ({ request }) => {
    if (!Number.isInteger(USER_ID) || USER_ID <= 0) {
      throw new Error('USER_ID must be a positive integer.');
    }

    const deleteRoute = Routes.DELETE_USER.replace('{id}', String(USER_ID));
    const response = await request.delete(`${BASE_URL}${deleteRoute}`);

    expect(response.status(), 'Deleting a user should return HTTP 200.').toBe(200);

    const deletedUser = await response.json();
    expect(deletedUser.id, 'Delete response should identify the deleted user.').toBe(USER_ID);
  });
});
