import path from 'node:path';
import dotenv from 'dotenv';

// Real environment variables win over .env, so CI can inject its own values.
dotenv.config({ path: path.resolve(__dirname, '../../.env'), quiet: true });

function required(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(`Missing environment variable ${name}. Copy .env.example to .env or set it in CI.`);
  }
  return value;
}

export type UserRole = 'standard' | 'problem' | 'lockedOut';

export interface Credentials {
  username: string;
  password: string;
}

const usernameVariables: Record<UserRole, string> = {
  standard: 'STANDARD_USER',
  problem: 'PROBLEM_USER',
  lockedOut: 'LOCKED_OUT_USER',
};

export const env = {
  uiBaseUrl: required('UI_BASE_URL'),
  apiBaseUrl: required('API_BASE_URL'),
};

/** Resolved on demand, so an API-only run does not need UI credentials. */
export function credentialsFor(role: UserRole): Credentials {
  return {
    username: required(usernameVariables[role]),
    password: required('SAUCE_PASSWORD'),
  };
}

export function storageStatePath(role: UserRole): string {
  return path.resolve(__dirname, `../../.auth/${role}.json`);
}
