
test('GET posts API', async ({ request }) => {
  const response = await request.get(
    'https://jsonplaceholder.typicode.com/posts/1'
  );

  expect(response.status()).toBe(200);

  const body = await response.json();

  //console.log(body);

  expect(body.id).toBe(1);
  expect(body.userId).toBe(1);
  expect(body.title).toContain('sunt aut facere repellat');

});