import { test, expect } from '@playwright/test';

test.describe.configure({ mode: 'serial' });

let postId;

test('POST create new post', async ({ request }) => {

  const response = await request.post(
    'https://jsonplaceholder.typicode.com/posts',
    {
      data: {
        title: 'Playwright API Testing',
        body: 'Learning POST request',
        userId: 101
      }
    }
  );

  expect(response.status()).toBe(201);

  const body = await response.json();

  console.log(body);

  expect(body.title).toBe('Playwright API Testing');

  postId = body.id;

  console.log("Created Post ID:", postId);

});


test('PUT update post', async ({ request }) => {

  const response = await request.put(
    `https://jsonplaceholder.typicode.com/posts/${postId}`,
    {
      data: {
        id: postId,
        title: 'Updated Title',
        body: 'Updated Body',
        userId: 1
      }
    }
  );

  expect(response.status()).toBe(200);

  const body = await response.json();

  console.log(body);

  expect(body.title).toBe('Updated Title');

});


test('DELETE post', async ({ request }) => {

  const response = await request.delete(
    `https://jsonplaceholder.typicode.com/posts/${postId}`
  );

  expect(response.status()).toBe(200);

  console.log('Post deleted successfully');

});