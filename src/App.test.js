const request = require('supertest');
const app = require('./index');

describe('GET /api/hello', () => {
  it('should return status 200', async () => {
    const response = await request(app).get('/api/hello');
    expect(response.statusCode).toBe(200);
  });
});