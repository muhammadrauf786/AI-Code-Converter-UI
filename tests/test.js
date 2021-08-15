const request = require('supertest');
const app = require('../src/index');

describe('API Endpoints', () => {
  it('should return 400 if code is missing', async () => {
    const res = await request(app)
      .post('/api/convert-code')
      .send({ targetLanguage: 'python' });
    expect(res.statusCode).toEqual(400);
    expect(res.body).toHaveProperty('error', 'Code and target language are required.');
  });

  it('should return 400 if code exceeds 5000 characters limit', async () => {
    const hugeCode = 'a'.repeat(5001);
    const res = await request(app)
      .post('/api/convert-code')
      .send({ code: hugeCode, targetLanguage: 'python' });
    expect(res.statusCode).toEqual(400);
    expect(res.body).toHaveProperty('error', 'Code exceeds 5,000 character limit.');
  });

  it('should serve static files', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toEqual(200);
    expect(res.headers['content-type']).toMatch(/text\/html/);
  });
});
