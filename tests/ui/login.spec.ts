import { credentialsFor, type Credentials } from '../../src/config/env';
import { expect, test } from '../../src/fixtures/test';

const rejectedLogins: { name: string; credentials: () => Credentials; error: string }[] = [
  {
    name: 'a locked-out user',
    credentials: () => credentialsFor('lockedOut'),
    error: 'Sorry, this user has been locked out.',
  },
  {
    name: 'a wrong password',
    credentials: () => ({ ...credentialsFor('standard'), password: 'not-the-password' }),
    error: 'Username and password do not match any user in this service',
  },
  {
    name: 'an empty username',
    credentials: () => ({ ...credentialsFor('standard'), username: '' }),
    error: 'Username is required',
  },
  {
    name: 'an empty password',
    credentials: () => ({ ...credentialsFor('standard'), password: '' }),
    error: 'Password is required',
  },
];

for (const { name, credentials, error } of rejectedLogins) {
  test(`login is rejected for ${name}`, async ({ loginPage, inventoryPage }) => {
    await loginPage.open();
    await loginPage.signIn(credentials());
    await expect(loginPage.error).toContainText(error);

    // The message alone does not prove access was refused, so try a protected page.
    await inventoryPage.open();
    await expect(loginPage.loginButton).toBeVisible();
    await expect(inventoryPage.list.names).toHaveCount(0);
  });
}
