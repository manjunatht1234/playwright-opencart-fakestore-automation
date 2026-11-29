# OpenCart Frontend Store – Web Test Scenarios

**Application URL:** `https://tutorialsninja.com/demo/`

Implement these scenarios following the framework conventions defined in `playwright-mcp-context.md`.

---
# 1. Invalid Login Flow

Scenario: Verify login failure with invalid customer credentials.

Test Steps:

1. Open the application.
2. Navigate to **My Account → Login**.
3. Enter an invalid email and/or password.
4. Submit the form.
5. Verify that authentication fails.
6. Verify the appropriate warning/error message.
7. Verify that the customer is not authenticated.

Expected warning for the supplied application scenario:

`Warning: No match for E-Mail Address and/or Password.`

## Expected Result

The invalid login is rejected and the expected warning is displayed.

---
