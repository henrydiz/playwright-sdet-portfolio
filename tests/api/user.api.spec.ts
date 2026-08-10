import { test, expect } from '../fixtures';


test('should create a new user', async ({ api }) => {

  const payload = {
    name: 'Henry',
    job: 'QA Engineer',
  };

  const response = await api.post('/users', {
    data: payload,
  });

  expect(response.status()).toBe(201);

  const responseBody = await response.json();


  const userId = responseBody.id;
  expect(userId).toBeDefined();

  expect(responseBody.name).toBe(payload.name);
  expect(responseBody.job).toBe(payload.job);
  expect(responseBody.id).toBeDefined();
});