import type { NewPost } from '../../src/api/types';
import { expect, test } from '../../src/fixtures/test';

test('POST /posts acknowledges a new post but does not persist it', async ({ api }) => {
  test.info().annotations.push({
    type: 'service limitation',
    description: 'JSONPlaceholder fakes writes, so 404 on read-back is its documented behaviour.',
  });
  const newPost: NewPost = { userId: 1, title: 'Read-back check', body: 'Created by the API suite' };

  const created = await api.createPost(newPost);
  expect(created.status).toBe(201);
  expect(created.body).toEqual({ ...newPost, id: expect.any(Number) });

  // Control: reading a seeded post works, so the 404 below means "not stored", not "endpoint broken".
  const seeded = await api.getPost(1);
  expect(seeded.status).toBe(200);
  expect(seeded.body.id).toBe(1);

  // Against a persisting service this fails, and should become: 200 with a body equal to created.body.
  const readBack = await api.getPost(created.body.id);
  expect(readBack.status).toBe(404);
  expect(readBack.body).toEqual({});
});
