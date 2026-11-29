# OpenCart Frontend Store – Web Test Scenarios

**Application URL:** `https://tutorialsninja.com/demo/`

Implement these scenarios following the framework conventions defined in `playwright-mcp-context.md`.

---
# 1. Logout Flow

 Scenario: Validate customer logout.

 Test Steps:

1. Open the application.
2. Log in using valid customer credentials.
3. Verify that authentication succeeds.
4. Navigate to the account logout option.
5. Click **Logout**.
6. Verify that the logout confirmation page is displayed.
7. Click **Continue**.
8. Verify the expected redirect, such as the homepage.
9. Verify that authenticated account options are no longer available.

## Expected Result

The customer is logged out successfully and can no longer access authenticated account options.

---