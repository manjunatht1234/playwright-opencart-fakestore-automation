# OpenCart Frontend Store – Web Test Scenarios

**Application URL:** `https://tutorialsninja.com/demo/`

Implement these scenarios following the framework conventions defined in `playwright-mcp-context.md`.

---

# 1. Valid Login Flow

Scenraio: Validate successful customer login.

Test Steps:

1. Open the application.
2. Register a new customer using dynamically generated unique data.
3. Verify successful registration.
4. Log out.
5. Log in again using the newly created credentials.
6. Verify successful authentication.

## Expected Result

Valid credentials are accepted and the customer reaches the authenticated My Account area.

---

