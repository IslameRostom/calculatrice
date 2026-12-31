const request = require('supertest');
const app = require('../index');

describe('API Calculatrice', () => {
  test('GET / retourne le statut de l\'API', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ message: 'Calculatrice API', status: 'ok' });
  });

  test('GET /add additionne deux nombres', async () => {
    const res = await request(app).get('/add?a=10&b=5');
    expect(res.statusCode).toBe(200);
    expect(res.body.operation).toBe('add');
    expect(res.body.result).toBe(15);
  });

  test('GET /subtract soustrait deux nombres', async () => {
    const res = await request(app).get('/subtract?a=10&b=5');
    expect(res.statusCode).toBe(200);
    expect(res.body.result).toBe(5);
  });

  test('GET /multiply multiplie deux nombres', async () => {
    const res = await request(app).get('/multiply?a=10&b=5');
    expect(res.statusCode).toBe(200);
    expect(res.body.result).toBe(50);
  });

  test('GET /divide divise deux nombres', async () => {
    const res = await request(app).get('/divide?a=10&b=5');
    expect(res.statusCode).toBe(200);
    expect(res.body.result).toBe(2);
  });

  test('GET /divide retourne une erreur pour division par zero', async () => {
    const res = await request(app).get('/divide?a=10&b=0');
    expect(res.statusCode).toBe(400);
    expect(res.body).toHaveProperty('error');
  });

  test('GET /add retourne une erreur si parametres invalides', async () => {
    const res = await request(app).get('/add?a=foo&b=2');
    expect(res.statusCode).toBe(400);
    expect(res.body).toHaveProperty('error');
  });
});
