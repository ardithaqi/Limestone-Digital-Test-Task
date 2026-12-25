import { credentialsFor, storageStatePath } from '../../src/config/env';
import { expect, test as setup } from '../../src/fixtures/test';

setup('sign in and save the session', async ({ page, userRole, loginPage, header }) => {
  await loginPage.open();
  await loginPage.signIn(credentialsFor(userRole));
  await expect(header.title).toHaveText('Products');
  await page.context().storageState({ path: storageStatePath(userRole) });
});
