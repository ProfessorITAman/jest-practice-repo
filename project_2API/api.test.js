const request = require('supertest');
const app = require('./app');

describe('GET /api/status', () => {
  it('должен возвращать статус 200 и JSON {status: "ok"}', async () => {
    const response = await request(app).get('/api/status');
    expect(response.status).toBe(200);
    expect(response.body.status).toBe('ok');
  });
});