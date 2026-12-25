import { test } from '@playwright/test';
import type { UserRole } from '../config/env';

interface KnownDefect {
  id: string;
  affects: UserRole;
  summary: string;
}

/** `id` stands in for a tracker key; a real project would link the ticket. */
export const knownDefects = {
  checkoutLastName: {
    id: 'KD-001',
    affects: 'problem',
    summary: 'Checkout: text typed into Last Name goes into First Name, so the order cannot continue',
  },
  itemTotalFormat: {
    id: 'KD-002',
    affects: 'standard',
    summary: 'Checkout overview: some item totals are not rounded, for example $59.980000000000004',
  },
} satisfies Record<string, KnownDefect>;

/**
 * Call immediately before the step that hits the defect. Failures before this call still
 * turn the build red; after it, the affected user must fail, and an unexpected pass
 * turns the build red because the defect has been fixed and this entry is stale.
 */
export function expectKnownDefect(defect: KnownDefect, role: UserRole): void {
  if (role !== defect.affects) return;
  const description = `${defect.id}: ${defect.summary}`;
  test.info().annotations.push({ type: 'known defect', description });
  test.fail(true, description);
}
