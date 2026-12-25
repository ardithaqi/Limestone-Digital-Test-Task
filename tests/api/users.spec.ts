import { userSchema } from '../../src/api/schemas/user.schema';
import { expect, test } from '../../src/fixtures/test';
import { schemaErrors } from '../../src/support/schema';

// First and last seeded users.
for (const id of [1, 10]) {
  test(`GET /users/${id} matches the user contract`, async ({ api }) => {
    const { status, body } = await api.getUser(id);

    expect(status).toBe(200);
    expect(schemaErrors(userSchema, body)).toEqual([]);
    expect(body.id, 'returns the requested user').toBe(id);
  });
}
