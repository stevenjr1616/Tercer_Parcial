const express = require('express');
const cors = require('cors');
const app = express();
require('dotenv').config();

const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// Simple in-memory datastore
let items = [
  { id: 1, title: 'Elemento 1', description: 'Descripción del elemento 1' },
  { id: 2, title: 'Elemento 2', description: 'Descripción del elemento 2' }
];
let nextId = 3;

// Routes
app.get('/api/items', (req, res) => {
  res.json(items);
});

app.get('/api/items/:id', (req, res) => {
  const id = Number(req.params.id);
  const item = items.find(i => i.id === id);
  if (!item) return res.status(404).json({ error: 'No encontrado' });
  res.json(item);
});

app.post('/api/items', (req, res) => {
  const { title, description } = req.body;
  if (!title) return res.status(400).json({ error: 'title es requerido' });
  const newItem = { id: nextId++, title, description: description || '' };
  items.push(newItem);
  res.status(201).json(newItem);
});

app.put('/api/items/:id', (req, res) => {
  const id = Number(req.params.id);
  const item = items.find(i => i.id === id);
  if (!item) return res.status(404).json({ error: 'No encontrado' });
  const { title, description } = req.body;
  if (title !== undefined) item.title = title;
  if (description !== undefined) item.description = description;
  res.json(item);
});

app.delete('/api/items/:id', (req, res) => {
  const id = Number(req.params.id);
  const idx = items.findIndex(i => i.id === id);
  if (idx === -1) return res.status(404).json({ error: 'No encontrado' });
  const deleted = items.splice(idx,1)[0];
  res.json(deleted);
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
