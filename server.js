const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'data.json');
const DIETS = ['veg', 'non-veg', 'egg'];

function seed() {
  const mk = (id, title, category, cuisine, diet, time, servings, difficulty, rating, ingredients, steps, favourite) => ({
    id, title, category, cuisine, diet, time, servings, difficulty, rating, favourite: !!favourite,
    ingredients: ingredients.map(i => ({ name: i[0], qty: i[1], unit: i[2] })), steps, notes: '', sample: true, createdAt: new Date().toISOString()
  });
  return {
    nextId: 100,
    recipes: [
      mk(1, 'Hyderabadi Chicken Biryani', 'Bread and Rice', 'Hyderabadi', 'non-veg', 90, 4, 'Hard', 5, [['Basmati rice', 500, 'g'], ['Chicken pieces', 750, 'g'], ['Curd', 200, 'g'], ['Ghee', 3, 'tbsp']], ['Marinate chicken with curd and spices for 1 hour.', 'Cook rice till 70 percent done.', 'Layer, seal and cook on dum.'], true),
      mk(2, 'Paneer Butter Masala', 'Main Course', 'Punjabi', 'veg', 40, 3, 'Medium', 5, [['Paneer', 250, 'g'], ['Tomato', 4, 'pcs'], ['Butter', 2, 'tbsp'], ['Fresh cream', 0.25, 'cup']], ['Blend tomato, onion and cashew.', 'Cook paste in butter till oil separates.', 'Add paneer and cream, simmer 3 minutes.'], true),
      mk(3, 'Masala Dosa', 'Breakfast', 'South Indian', 'veg', 35, 2, 'Medium', 4, [['Dosa batter', 2, 'cup'], ['Potato', 3, 'pcs'], ['Mustard seeds', 1, 'tsp']], ['Make spiced potato filling.', 'Spread batter thin on hot tawa.', 'Fill, fold and serve.']),
      mk(4, 'Dal Tadka', 'Main Course', 'North Indian', 'veg', 30, 4, 'Easy', 4, [['Toor dal', 1, 'cup'], ['Garlic', 6, 'cloves'], ['Ghee', 2, 'tbsp']], ['Pressure cook dal.', 'Pour hot ghee tadka over dal.']),
      mk(5, 'Egg Curry - Andhra Style', 'Main Course', 'Andhra', 'egg', 35, 3, 'Medium', 4, [['Egg', 6, 'pcs'], ['Onion', 3, 'pcs'], ['Tomato', 2, 'pcs']], ['Boil and peel eggs.', 'Cook onion-tomato masala.', 'Add eggs and simmer.']),
      mk(6, 'Masala Chai', 'Beverage', 'Indian', 'veg', 12, 2, 'Easy', 5, [['Milk', 1, 'cup'], ['Tea leaves', 2, 'tsp'], ['Ginger', 1, 'pcs']], ['Boil water with ginger and tea.', 'Add milk, simmer and strain.'])
    ]
  };
}
let db;
try { db = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8')); } catch { db = seed(); save(); }
function save() { fs.writeFileSync(DATA_FILE, JSON.stringify(db, null, 2)); }
function nextId() { return db.nextId++; }
const clean = v => (typeof v === 'string' ? v.trim() : '');

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.get('/health', (req, res) => res.json({ status: 'ok', project: '183-recipe-manager-pro', timestamp: new Date().toISOString() }));

function validate(b) {
  if (!clean(b.title)) return 'title is required';
  if (!clean(b.category)) return 'category is required';
  if (!clean(b.cuisine)) return 'cuisine is required';
  if (!DIETS.includes(b.diet)) return 'diet must be one of: ' + DIETS.join(', ');
  if (!(Number(b.time) >= 1 && Number(b.time) <= 600)) return 'time must be 1-600 minutes';
  if (!(Number(b.servings) >= 1 && Number(b.servings) <= 50)) return 'servings must be 1-50';
  if (b.rating !== undefined && !(Number(b.rating) >= 1 && Number(b.rating) <= 5)) return 'rating must be 1-5';
  if (!Array.isArray(b.ingredients) || b.ingredients.length === 0) return 'at least one ingredient is required';
  for (const i of b.ingredients) if (!i || !clean(i.name) || !(Number(i.qty) > 0)) return 'each ingredient needs name and qty > 0';
  if (!Array.isArray(b.steps) || b.steps.filter(s => clean(s)).length === 0) return 'at least one step is required';
  return null;
}
function normalize(b, base) {
  return {
    title: clean(b.title), category: clean(b.category), cuisine: clean(b.cuisine), diet: b.diet,
    time: Number(b.time), servings: Number(b.servings), difficulty: clean(b.difficulty) || 'Easy',
    rating: b.rating === undefined ? 3 : Number(b.rating), favourite: !!b.favourite,
    ingredients: b.ingredients.map(i => ({ name: clean(i.name), qty: Number(i.qty), unit: clean(i.unit) })),
    steps: b.steps.map(s => clean(s)).filter(Boolean), notes: clean(b.notes),
    sample: base ? base.sample : false, createdAt: base ? base.createdAt : new Date().toISOString()
  };
}
app.get('/api/recipes', (req, res) => {
  let list = db.recipes;
  if (req.query.category) list = list.filter(r => r.category.toLowerCase() === String(req.query.category).toLowerCase());
  if (req.query.cuisine) list = list.filter(r => r.cuisine.toLowerCase() === String(req.query.cuisine).toLowerCase());
  if (req.query.diet) list = list.filter(r => r.diet === req.query.diet);
  if (req.query.favourite === 'true') list = list.filter(r => r.favourite);
  if (req.query.maxTime) list = list.filter(r => r.time <= Number(req.query.maxTime));
  if (req.query.q) { const q = String(req.query.q).toLowerCase(); list = list.filter(r => (r.title + ' ' + r.cuisine + ' ' + r.category + ' ' + r.ingredients.map(i => i.name).join(' ')).toLowerCase().includes(q)); }
  if (req.query.sort === 'quickest') list = [...list].sort((a, b) => a.time - b.time);
  if (req.query.sort === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);
  if (req.query.sort === 'name') list = [...list].sort((a, b) => a.title.localeCompare(b.title));
  res.json(list);
});
app.get('/api/recipes/:id', (req, res) => {
  const r = db.recipes.find(x => x.id === Number(req.params.id));
  if (!r) return res.status(404).json({ error: 'recipe not found' });
  res.json(r);
});
app.post('/api/recipes', (req, res) => {
  const b = req.body || {}; const err = validate(b);
  if (err) return res.status(400).json({ error: err });
  if (db.recipes.some(r => r.title.toLowerCase() === clean(b.title).toLowerCase()))
    return res.status(409).json({ error: 'recipe with this title already exists' });
  const r = { id: nextId(), ...normalize(b, null) };
  db.recipes.push(r); save(); res.status(201).json(r);
});
app.put('/api/recipes/:id', (req, res) => {
  const r = db.recipes.find(x => x.id === Number(req.params.id));
  if (!r) return res.status(404).json({ error: 'recipe not found' });
  const merged = { ...r, ...(req.body || {}) }; const err = validate(merged);
  if (err) return res.status(400).json({ error: err });
  if (db.recipes.some(x => x.id !== r.id && x.title.toLowerCase() === clean(merged.title).toLowerCase()))
    return res.status(409).json({ error: 'recipe with this title already exists' });
  Object.assign(r, normalize(merged, r)); save(); res.json(r);
});
app.patch('/api/recipes/:id/favourite', (req, res) => {
  const r = db.recipes.find(x => x.id === Number(req.params.id));
  if (!r) return res.status(404).json({ error: 'recipe not found' });
  r.favourite = req.body && typeof req.body.favourite === 'boolean' ? req.body.favourite : !r.favourite;
  save(); res.json(r);
});
app.delete('/api/recipes/:id', (req, res) => {
  const i = db.recipes.findIndex(x => x.id === Number(req.params.id));
  if (i < 0) return res.status(404).json({ error: 'recipe not found' });
  const [removed] = db.recipes.splice(i, 1); save(); res.json({ deleted: true, recipe: removed });
});
app.post('/api/shopping-list', (req, res) => {
  const items = (req.body || {}).items;
  if (!Array.isArray(items) || items.length === 0) return res.status(400).json({ error: 'items array is required: [{recipeId, servings}]' });
  const totals = new Map();
  for (const item of items) {
    const r = db.recipes.find(x => x.id === Number(item.recipeId));
    if (!r) return res.status(404).json({ error: 'recipe not found: ' + item.recipeId });
    const servings = item.servings === undefined ? r.servings : Number(item.servings);
    if (!(servings >= 1 && servings <= 50)) return res.status(400).json({ error: 'servings must be 1-50' });
    const factor = servings / r.servings;
    for (const ing of r.ingredients) {
      const key = ing.name.toLowerCase() + '|' + ing.unit.toLowerCase();
      const prev = totals.get(key) || { name: ing.name, qty: 0, unit: ing.unit };
      prev.qty = Math.round((prev.qty + ing.qty * factor) * 100) / 100;
      totals.set(key, prev);
    }
  }
  res.json({ items: [...totals.values()] });
});

app.use('/api', (req, res) => res.status(404).json({ error: 'route not found' }));
app.use((err, req, res, next) => res.status(400).json({ error: 'invalid JSON body' }));
app.listen(PORT, () => console.log('183-recipe-manager-pro listening on port ' + PORT));
