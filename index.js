const express = require('express');

const app = express();

app.get('/', (req, res) => {
  res.json({ message: 'Calculatrice API', status: 'ok' });
});

function parseNumbers(req, res) {
  const a = Number(req.query.a);
  const b = Number(req.query.b);
  if (req.query.a === undefined || req.query.b === undefined || Number.isNaN(a) || Number.isNaN(b)) {
    res.status(400).json({ error: 'Parametres invalides. Utilisez a et b numeriques.' });
    return null;
  }
  return { a, b };
}

app.get('/add', (req, res) => {
  const n = parseNumbers(req, res);
  if (!n) return;
  res.json({ operation: 'add', a: n.a, b: n.b, result: n.a + n.b });
});

app.get('/subtract', (req, res) => {
  const n = parseNumbers(req, res);
  if (!n) return;
  res.json({ operation: 'subtract', a: n.a, b: n.b, result: n.a - n.b });
});

app.get('/multiply', (req, res) => {
  const n = parseNumbers(req, res);
  if (!n) return;
  res.json({ operation: 'multiply', a: n.a, b: n.b, result: n.a * n.b });
});

app.get('/divide', (req, res) => {
  const n = parseNumbers(req, res);
  if (!n) return;
  if (n.b === 0) {
    return res.status(400).json({ error: 'Division par zero impossible.' });
  }
  res.json({ operation: 'divide', a: n.a, b: n.b, result: n.a / n.b });
});

module.exports = app;
// test webhook 2
// test webhook 2
