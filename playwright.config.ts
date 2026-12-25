import { setDefaultResultOrder } from 'node:dns';
import { defineConfig, devices } from '@playwright/test';
import { env, storageStatePath, type UserRole } from './src/config/env';
import type { TestOptions } from './src/fixtures/test';

// Where a network offers IPv6 but cannot route it, Playwright waits 5 seconds before trying IPv4.
setDefaultResultOrder('ipv4first');

const ui = { ...devices['Desktop Chrome'], baseURL: env.uiBaseUrl, testIdAttribute: 'data-test' };
const signedInAs = (role: UserRole) => ({ ...ui, userRole: role, storageState: storageStatePath(role) });

export default defineConfig<TestOptions>({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  // No local retries, so flakiness stays visible. One in CI, because both targets are public sites.
  retries: process.env.CI ? 1 : 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    // One sign-in project per user, so a broken login for one user cannot block the other.
    { name: 'setup-standard', testMatch: 'setup/auth.setup.ts', use: { ...ui, userRole: 'standard' } },
    { name: 'setup-problem', testMatch: 'setup/auth.setup.ts', use: { ...ui, userRole: 'problem' } },
    {
      name: 'ui-standard',
      testMatch: ['ui/checkout.spec.ts', 'ui/item-total-format.spec.ts'],
      dependencies: ['setup-standard'],
      use: signedInAs('standard'),
    },
    {
      name: 'ui-problem',
      testMatch: 'ui/checkout.spec.ts',
      dependencies: ['setup-problem'],
      use: signedInAs('problem'),
    },
    { name: 'ui-guest', testMatch: 'ui/login.spec.ts', use: ui },
    // JSONPlaceholder sometimes stalls on a POST. One retry keeps the run usable, and the report still says "flaky".
    { name: 'api', testMatch: 'api/*.spec.ts', retries: 1, use: { baseURL: env.apiBaseUrl } },
  ],
});
