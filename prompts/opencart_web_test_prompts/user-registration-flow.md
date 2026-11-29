# OpenCart Frontend Store – Web Test Scenarios

**Application URL:** `https://tutorialsninja.com/demo/`

Implement these scenarios following the framework conventions defined in `playwright-mcp-context.md`.

---

# 1. User Registration Flow


Scenario: Validate successful customer registration in the OpenCart frontend.

Test Steps:

1. Open the application.
2. Navigate to **My Account → Register**.
3. Verify that the registration page is displayed.
4. Generate a unique customer email.
5. Enter valid values for:
   - First Name
   - Last Name
   - Email Address
   - Telephone
   - Password
   - Password Confirmation
6. Accept the Privacy Policy.
7. Submit the registration form.
8. Verify that registration succeeds.
9. Verify the account-created confirmation, such as **"Your Account Has Been Created!"**.
10. Verify that the newly created account is available through the expected account navigation.

## Expected Result

The registration completes successfully and the confirmation message is displayed.

---