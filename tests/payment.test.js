const request = require('supertest');
const app = require('../src/app');

describe('Health Check', () => {
  test('GET /health returns 200', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('ok');
    expect(res.body.service).toBe('payment-api');
  });
});

describe('POST /api/payments', () => {
  test('creates a payment successfully', async () => {
    const res = await request(app)
      .post('/api/payments')
      .send({ amount: 100, currency: 'USD', description: 'Test payment' });

    expect(res.statusCode).toBe(201);
    expect(res.body.id).toBeDefined();
    expect(res.body.amount).toBe(100);
    expect(res.body.currency).toBe('USD');
    expect(res.body.status).toBe('pending');
  });

  test('returns 400 if amount is missing', async () => {
    const res = await request(app)
      .post('/api/payments')
      .send({ currency: 'USD' });
    expect(res.statusCode).toBe(400);
    expect(res.body.error).toBeDefined();
  });

  test('returns 400 if currency is missing', async () => {
    const res = await request(app)
      .post('/api/payments')
      .send({ amount: 100 });
    expect(res.statusCode).toBe(400);
    expect(res.body.error).toBeDefined();
  });

  test('returns 400 if amount is negative', async () => {
    const res = await request(app)
      .post('/api/payments')
      .send({ amount: -50, currency: 'USD' });
    expect(res.statusCode).toBe(400);
    expect(res.body.error).toBeDefined();
  });
});

describe('GET /api/payments', () => {
  test('returns list of payments', async () => {
    const res = await request(app).get('/api/payments');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body.payments)).toBe(true);
    expect(res.body.total).toBeDefined();
  });
});

describe('GET /api/payments/:id', () => {
  test('returns 404 for non-existent payment', async () => {
    const res = await request(app).get('/api/payments/pay_invalid');
    expect(res.statusCode).toBe(404);
    expect(res.body.error).toBe('Payment not found');
  });

  test('returns payment by id', async () => {
    const create = await request(app)
      .post('/api/payments')
      .send({ amount: 200, currency: 'EUR' });

    const res = await request(app).get(`/api/payments/${create.body.id}`);
    expect(res.statusCode).toBe(200);
    expect(res.body.id).toBe(create.body.id);
  });
});

describe('PATCH /api/payments/:id/status', () => {
  test('updates payment status to completed', async () => {
    const create = await request(app)
      .post('/api/payments')
      .send({ amount: 300, currency: 'GBP' });

    const res = await request(app)
      .patch(`/api/payments/${create.body.id}/status`)
      .send({ status: 'completed' });

    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('completed');
  });

  test('returns 400 for invalid status', async () => {
    const create = await request(app)
      .post('/api/payments')
      .send({ amount: 300, currency: 'GBP' });

    const res = await request(app)
      .patch(`/api/payments/${create.body.id}/status`)
      .send({ status: 'invalid_status' });

    expect(res.statusCode).toBe(400);
  });
});

describe('404 Handler', () => {
  test('returns 404 for unknown routes', async () => {
    const res = await request(app).get('/unknown-route');
    expect(res.statusCode).toBe(404);
  });
});
