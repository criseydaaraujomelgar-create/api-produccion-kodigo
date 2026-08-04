const test = require('node:test');
const assert = require('node:assert');
const request = require('supertest');
const app = require('../src/app');

test('GET /health responde estado ok', async () => {
  const response = await request(app).get('/health');

  assert.strictEqual(response.statusCode, 200);
  assert.strictEqual(response.body.status, 'ok');
  assert.ok(response.body.timestamp);
});