'use strict';
/* Recipe Manager Pro - Project #183 - Advanced
   Offline only. Data lives in localStorage (guarded for file:// use). */

var STORE_KEY = 'recipeManagerPro183.v1';

function seedRecipes() {
  var now = Date.now();
  function r(id, title, category, cuisine, diet, time, servings, difficulty, rating, ingredients, steps, notes, favourite) {
    return { id: id, title: title, category: category, cuisine: cuisine, diet: diet, time: time,
      servings: servings, difficulty: difficulty, rating: rating, favourite: !!favourite,
      ingredients: ingredients.map(function (i) { return { name: i[0], qty: i[1], unit: i[2] }; }),
      steps: steps, notes: notes, createdAt: now - id * 86400000, sample: true };
  }
  return [
    r(1, 'Hyderabadi Chicken Biryani', 'Bread and Rice', 'Hyderabadi', 'non-veg', 90, 4, 'Hard', 5,
      [['Basmati rice', 500, 'g'], ['Chicken pieces', 750, 'g'], ['Curd', 200, 'g'], ['Onion', 4, 'pcs'],
       ['Ginger garlic paste', 2, 'tbsp'], ['Biryani masala', 2, 'tbsp'], ['Mint leaves', 1, 'cup'],
       ['Saffron milk', 0.25, 'cup'], ['Ghee', 3, 'tbsp'], ['Salt', 2, 'tsp']],
      ['Marinate chicken with curd, masala, ginger garlic paste and salt for 1 hour.',
       'Cook soaked rice in salted water till 70 percent done, then drain.',
       'Layer rice over chicken, top with fried onion, mint, saffron milk and ghee.',
       'Seal the handi and cook on dum: 10 minutes high flame, 35 minutes low.',
       'Rest 10 minutes, open and mix gently from the sides.'],
      'Serve with mirchi ka salan and raita. Sample recipe - adjust chilli to taste.', true),
    r(2, 'Paneer Butter Masala', 'Main Course', 'Punjabi', 'veg', 40, 3, 'Medium', 5,
      [['Paneer', 250, 'g'], ['Tomato', 4, 'pcs'], ['Onion', 2, 'pcs'], ['Cashew', 10, 'pcs'],
       ['Butter', 2, 'tbsp'], ['Fresh cream', 0.25, 'cup'], ['Garam masala', 1, 'tsp'], ['Kasuri methi', 1, 'tsp']],
      ['Blend tomato, onion and soaked cashew into a smooth paste.',
       'Melt butter, cook the paste till oil separates.',
       'Add garam masala, salt and a little sugar. Simmer 5 minutes.',
       'Add paneer cubes and cream. Cook 3 minutes only so paneer stays soft.',
       'Crush kasuri methi on top and serve.'],
      'Pairs well with butter naan or jeera rice.', true),
    r(3, 'Masala Dosa with Coconut Chutney', 'Breakfast', 'South Indian', 'veg', 35, 2, 'Medium', 4,
      [['Dosa batter', 2, 'cup'], ['Potato', 3, 'pcs'], ['Onion', 1, 'pcs'], ['Mustard seeds', 1, 'tsp'],
       ['Curry leaves', 8, 'pcs'], ['Turmeric powder', 0.5, 'tsp'], ['Grated coconut', 0.5, 'cup'], ['Green chilli', 2, 'pcs']],
      ['Boil and roughly mash potato. Temper mustard, curry leaves and onion.',
       'Mix potato with turmeric and salt for the filling.',
       'Spread batter thin on a hot tawa, drizzle oil, cook till crisp.',
       'Place filling, fold the dosa and serve hot.',
       'Grind coconut, chilli and salt with water for chutney.'],
      'Batter should be at room temperature for crisp dosas.'),
    r(4, 'Dal Tadka', 'Main Course', 'North Indian', 'veg', 30, 4, 'Easy', 4,
      [['Toor dal', 1, 'cup'], ['Tomato', 2, 'pcs'], ['Garlic', 6, 'cloves'], ['Ghee', 2, 'tbsp'],
       ['Cumin seeds', 1, 'tsp'], ['Dry red chilli', 2, 'pcs'], ['Turmeric powder', 0.5, 'tsp']],
      ['Pressure cook dal with turmeric and salt for 3 whistles.',
       'Mash lightly and simmer with chopped tomato.',
       'Heat ghee, add cumin, garlic and red chilli till garlic turns golden.',
       'Pour the tadka over dal and cover for 2 minutes.'],
      'A squeeze of lemon at the end lifts the flavour.'),
    r(5, 'Egg Curry - Andhra Style', 'Main Course', 'Andhra', 'egg', 35, 3, 'Medium', 4,
      [['Egg', 6, 'pcs'], ['Onion', 3, 'pcs'], ['Tomato', 2, 'pcs'], ['Red chilli powder', 1.5, 'tsp'],
       ['Coriander powder', 1, 'tsp'], ['Curry leaves', 10, 'pcs'], ['Oil', 3, 'tbsp']],
      ['Boil eggs, peel and make small slits on each.',
       'Fry onion till brown, add tomato and cook to a masala.',
       'Add spice powders, salt and half a cup of water. Simmer 5 minutes.',
       'Add eggs, coat with masala and cook 4 more minutes.'],
      'Best with hot rice and a little ghee.'),
    r(6, 'Masala Chai', 'Beverage', 'Indian', 'veg', 12, 2, 'Easy', 5,
      [['Water', 1.5, 'cup'], ['Milk', 1, 'cup'], ['Tea leaves', 2, 'tsp'], ['Ginger', 1, 'inch piece'],
       ['Cardamom', 2, 'pcs'], ['Sugar', 2, 'tsp']],
      ['Boil water with crushed ginger and cardamom.',
       'Add tea leaves and simmer 2 minutes.',
       'Add milk and sugar, bring to a boil twice.',
       'Strain and serve hot.'],
      'Do not over-boil after adding milk.'),
    r(7, 'Vegetable Pulao', 'Bread and Rice', 'Indian', 'veg', 30, 4, 'Easy', 3,
      [['Basmati rice', 2, 'cup'], ['Mixed vegetables', 2, 'cup'], ['Onion', 1, 'pcs'],
       ['Whole garam masala', 1, 'tbsp'], ['Ghee', 2, 'tbsp'], ['Mint leaves', 0.25, 'cup']],
      ['Wash and soak rice for 20 minutes.',
       'Fry whole spices and onion in ghee, add vegetables.',
       'Add rice, 3.5 cups water and salt. Cook covered on low flame.',
       'Rest 10 minutes and fluff with a fork.'],
      'Serve with raita and papad.'),
    r(8, 'Gulab Jamun', 'Dessert', 'Indian', 'veg', 50, 6, 'Medium', 5,
      [['Khoya', 250, 'g'], ['Maida', 3, 'tbsp'], ['Sugar', 2, 'cup'], ['Water', 2, 'cup'],
       ['Cardamom powder', 0.5, 'tsp'], ['Rose water', 1, 'tsp'], ['Ghee for frying', 2, 'cup']],
      ['Make a one-string sugar syrup with cardamom and rose water.',
       'Knead khoya and maida into a soft dough, rest 10 minutes.',
       'Roll smooth balls without cracks.',
       'Fry on low flame till evenly golden brown.',
       'Soak in warm syrup for at least 2 hours.'],
      'Syrup should be warm, not boiling, when jamuns go in.')
  ];
}

/* ---------- pure helpers (also used by tests) ---------- */
function escapeHtml(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}
function formatQty(q) {
  if (!isFinite(q)) return '0';
  var rounded = Math.round(q * 100) / 100;
  if (rounded === Math.floor(rounded)) return String(rounded);
  return String(rounded).replace(/0+$/, '').replace(/\.$/, '');
}
function scaleQty(qty, baseServings, targetServings) {
  if (!(baseServings > 0) || !(targetServings > 0)) return 0;
  return qty * targetServings / baseServings;
}
function parseIngredients(text) {
  var out = [], errors = [];
  String(text || '').split('\n').forEach(function (line, idx) {
    var t = line.trim();
    if (!t) return;
    var parts = t.split('|').map(function (p) { return p.trim(); });
    if (parts.length !== 3 || !parts[0] || !parts[2]) {
      errors.push('Ingredient line ' + (idx + 1) + ' must be: name | quantity | unit');
      return;
    }
    var qty = Number(parts[1]);
    if (!isFinite(qty) || qty <= 0 || qty > 100000) {
      errors.push('Ingredient line ' + (idx + 1) + ' quantity must be a number above 0.');
      return;
    }
    out.push({ name: parts[0].slice(0, 60), qty: qty, unit: parts[2].slice(0, 20) });
  });
  return { items: out, errors: errors };
}
function validateRecipe(d) {
  var errors = [];
  if (!d.title || d.title.trim().length < 3) errors.push('Title needs at least 3 characters.');
  if (d.title && d.title.trim().length > 80) errors.push('Title must be 80 characters or less.');
  if (!d.cuisine || d.cuisine.trim().length < 2) errors.push('Cuisine is required.');
  if (['veg', 'non-veg', 'egg'].indexOf(d.diet) === -1) errors.push('Pick a valid diet type.');
  if (!Number.isInteger(d.time) || d.time < 1 || d.time > 600) errors.push('Time must be a whole number from 1 to 600 minutes.');
  if (!Number.isInteger(d.servings) || d.servings < 1 || d.servings > 50) errors.push('Servings must be a whole number from 1 to 50.');
  if (!Number.isInteger(d.rating) || d.rating < 1 || d.rating > 5) errors.push('Rating must be a whole number from 1 to 5.');
  if (!d.ingredients || d.ingredients.length === 0) errors.push('Add at least one ingredient.');
  if (!d.steps || d.steps.length === 0) errors.push('Add at least one method step.');
  return errors;
}
function mergeShopping(list, additions) {
  var out = list.map(function (i) { return { name: i.name, qty: i.qty, unit: i.unit, done: !!i.done }; });
  additions.forEach(function (a) {
    var key = a.name.toLowerCase() + '|' + a.unit.toLowerCase();
    var found = null;
    out.forEach(function (i) { if ((i.name.toLowerCase() + '|' + i.unit.toLowerCase()) === key && !i.done) found = i; });
    if (found) found.qty = Math.round((found.qty + a.qty) * 100) / 100;
    else out.push({ name: a.name, qty: Math.round(a.qty * 100) / 100, unit: a.unit, done: false });
  });
  return out;
}
function dietLabel(d) { return d === 'veg' ? 'Veg' : d === 'non-veg' ? 'Non-veg' : 'Contains egg'; }

/* ---------- storage (guarded) ---------- */
var memoryFallback = null;
function loadState() {
  try {
    var raw = window.localStorage.getItem(STORE_KEY);
    if (raw) {
      var parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.recipes) && Array.isArray(parsed.shopping)) return parsed;
    }
  } catch (e) { /* file:// or private mode: fall through to seed */ }
  if (memoryFallback) return memoryFallback;
  return { recipes: seedRecipes(), shopping: [], nextId: 100 };
}
function saveState() {
  memoryFallback = state;
  try { window.localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* keep in memory */ }
}

var state = loadState();
if (!state.nextId) state.nextId = 100;
var selectedId = state.recipes.length ? state.recipes[0].id : null;
var scaleServings = null;
var editingId = null;

function $(id) { return document.getElementById(id); }
function selectedRecipe() {
  for (var i = 0; i < state.recipes.length; i++) if (state.recipes[i].id === selectedId) return state.recipes[i];
  return null;
}

/* ---------- rendering ---------- */
function fillFilterOptions() {
  var cats = {}, cuisines = {};
  state.recipes.forEach(function (r) { cats[r.category] = 1; cuisines[r.cuisine] = 1; });
  function fill(sel, values, allLabel) {
    var current = sel.value;
    sel.innerHTML = '<option value="">' + escapeHtml(allLabel) + '</option>' +
      Object.keys(values).sort().map(function (v) {
        return '<option value="' + escapeHtml(v) + '">' + escapeHtml(v) + '</option>';
      }).join('');
    sel.value = values[current] ? current : '';
  }
  fill($('filterCategory'), cats, 'All categories');
  fill($('filterCuisine'), cuisines, 'All cuisines');
}
function visibleRecipes() {
  var q = $('search').value.trim().toLowerCase();
  var cat = $('filterCategory').value, cui = $('filterCuisine').value, diet = $('filterDiet').value;
  var maxTime = parseInt($('filterTime').value, 10);
  var favOnly = $('favOnly').checked, sort = $('sortBy').value;
  var list = state.recipes.filter(function (r) {
    if (cat && r.category !== cat) return false;
    if (cui && r.cuisine !== cui) return false;
    if (diet && r.diet !== diet) return false;
    if (favOnly && !r.favourite) return false;
    if (isFinite(maxTime) && maxTime > 0 && r.time > maxTime) return false;
    if (q) {
      var hay = (r.title + ' ' + r.cuisine + ' ' + r.category + ' ' +
        r.ingredients.map(function (i) { return i.name; }).join(' ')).toLowerCase();
      if (hay.indexOf(q) === -1) return false;
    }
    return true;
  });
  list.sort(function (a, b) {
    if (sort === 'name') return a.title.localeCompare(b.title);
    if (sort === 'time') return a.time - b.time;
    if (sort === 'rating') return b.rating - a.rating || a.title.localeCompare(b.title);
    return b.createdAt - a.createdAt;
  });
  return list;
}
function renderStats() {
  var total = state.recipes.length;
  var veg = state.recipes.filter(function (r) { return r.diet === 'veg'; }).length;
  var fav = state.recipes.filter(function (r) { return r.favourite; }).length;
  var avg = total ? Math.round(state.recipes.reduce(function (s, r) { return s + r.time; }, 0) / total) : 0;
  $('statTotal').textContent = total;
  $('statVeg').textContent = veg;
  $('statFav').textContent = fav;
  $('statAvg').textContent = avg + ' min';
}
function renderGrid() {
  var list = visibleRecipes();
  $('resultCount').textContent = 'Showing ' + list.length + ' of ' + state.recipes.length + ' recipes.';
  $('gridEmpty').hidden = list.length > 0;
  $('recipeGrid').innerHTML = list.map(function (r) {
    return '<article class="card' + (r.id === selectedId ? ' selected' : '') + '" data-id="' + r.id + '" tabindex="0" role="button" aria-label="Open ' + escapeHtml(r.title) + '">' +
      '<h3>' + escapeHtml(r.title) + '</h3>' +
      '<p class="meta">' + escapeHtml(r.cuisine) + ' | ' + escapeHtml(r.category) + '<br>' +
      r.time + ' min | Serves ' + r.servings + ' | ' + escapeHtml(r.difficulty) + ' | Rating ' + r.rating + '/5</p>' +
      '<div class="tags"><span class="tag ' + escapeHtml(r.diet) + '">' + dietLabel(r.diet) + '</span>' +
      (r.favourite ? '<span class="tag fav">Favourite</span>' : '') +
      (r.sample ? '<span class="tag">Sample</span>' : '<span class="tag">My recipe</span>') +
      '</div></article>';
  }).join('');
  Array.prototype.forEach.call($('recipeGrid').querySelectorAll('.card'), function (card) {
    function open() { selectRecipe(Number(card.getAttribute('data-id'))); }
    card.addEventListener('click', open);
    card.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
  });
}
function renderDetail() {
  var r = selectedRecipe();
  $('detailPanel').hidden = !r;
  if (!r) return;
  if (!scaleServings || scaleServings < 1) scaleServings = r.servings;
  $('dTitle').textContent = r.title;
  $('dMeta').textContent = r.cuisine + ' | ' + r.category + ' | ' + dietLabel(r.diet) + ' | ' + r.time +
    ' minutes | ' + r.difficulty + ' | Rating ' + r.rating + '/5' + (r.sample ? ' | Sample recipe' : ' | My recipe');
  $('btnFav').textContent = r.favourite ? 'Remove favourite' : 'Mark favourite';
  $('scaleServings').textContent = scaleServings;
  $('scaleNote').textContent = scaleServings === r.servings
    ? 'Original quantities for ' + r.servings + ' servings.'
    : 'Scaled from ' + r.servings + ' to ' + scaleServings + ' servings.';
  $('dIngredients').innerHTML = r.ingredients.map(function (i) {
    return '<li><span class="qty">' + formatQty(scaleQty(i.qty, r.servings, scaleServings)) + ' ' +
      escapeHtml(i.unit) + '</span> ' + escapeHtml(i.name) + '</li>';
  }).join('');
  $('dSteps').innerHTML = r.steps.map(function (s) { return '<li>' + escapeHtml(s) + '</li>'; }).join('');
  $('dNotes').textContent = r.notes || '';
}
function renderShopping() {
  var list = state.shopping;
  $('shopCount').textContent = list.length + (list.length === 1 ? ' item' : ' items');
  $('shopEmpty').hidden = list.length > 0;
  $('shopList').innerHTML = list.map(function (i, idx) {
    return '<div class="shop-item' + (i.done ? ' done' : '') + '">' +
      '<input type="checkbox" data-shop="' + idx + '"' + (i.done ? ' checked' : '') + ' aria-label="Mark bought">' +
      '<label>' + formatQty(i.qty) + ' ' + escapeHtml(i.unit) + ' ' + escapeHtml(i.name) + '</label>' +
      '<button type="button" data-shop-del="' + idx + '">Remove</button></div>';
  }).join('');
  Array.prototype.forEach.call($('shopList').querySelectorAll('[data-shop]'), function (box) {
    box.addEventListener('change', function () {
      state.shopping[Number(box.getAttribute('data-shop'))].done = box.checked;
      saveState(); renderShopping();
    });
  });
  Array.prototype.forEach.call($('shopList').querySelectorAll('[data-shop-del]'), function (btn) {
    btn.addEventListener('click', function () {
      state.shopping.splice(Number(btn.getAttribute('data-shop-del')), 1);
      saveState(); renderShopping();
    });
  });
}
function renderAll() { fillFilterOptions(); renderStats(); renderGrid(); renderDetail(); renderShopping(); }
function selectRecipe(id) {
  selectedId = id;
  var r = selectedRecipe();
  scaleServings = r ? r.servings : null;
  renderGrid(); renderDetail();
  if (r && $('detailPanel').scrollIntoView) $('detailPanel').scrollIntoView({ block: 'nearest' });
}

/* ---------- CRUD ---------- */
function openForm(recipe) {
  editingId = recipe ? recipe.id : null;
  $('formTitle').textContent = recipe ? 'Edit recipe' : 'Add recipe';
  $('btnSave').textContent = recipe ? 'Save changes' : 'Save recipe';
  $('fTitle').value = recipe ? recipe.title : '';
  $('fCategory').value = recipe ? recipe.category : 'Main Course';
  $('fCuisine').value = recipe ? recipe.cuisine : '';
  $('fDiet').value = recipe ? recipe.diet : 'veg';
  $('fTime').value = recipe ? recipe.time : '';
  $('fServings').value = recipe ? recipe.servings : '';
  $('fDifficulty').value = recipe ? recipe.difficulty : 'Easy';
  $('fRating').value = recipe ? recipe.rating : 4;
  $('fIngredients').value = recipe
    ? recipe.ingredients.map(function (i) { return i.name + ' | ' + i.qty + ' | ' + i.unit; }).join('\n') : '';
  $('fSteps').value = recipe ? recipe.steps.join('\n') : '';
  $('fNotes').value = recipe ? (recipe.notes || '') : '';
  $('formError').textContent = '';
  $('formPanel').hidden = false;
  $('fTitle').focus();
}
function readForm() {
  var parsed = parseIngredients($('fIngredients').value);
  var steps = $('fSteps').value.split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
  var data = {
    title: $('fTitle').value.trim(), category: $('fCategory').value,
    cuisine: $('fCuisine').value.trim(), diet: $('fDiet').value,
    time: Number($('fTime').value), servings: Number($('fServings').value),
    difficulty: $('fDifficulty').value, rating: Number($('fRating').value),
    ingredients: parsed.items, steps: steps, notes: $('fNotes').value.trim().slice(0, 400)
  };
  var errors = parsed.errors.concat(validateRecipe(data));
  return { data: data, errors: errors };
}
function saveRecipeFromForm() {
  var res = readForm();
  if (res.errors.length) {
    $('formError').textContent = res.errors.join(' ');
    return false;
  }
  var d = res.data;
  if (editingId) {
    var r = null;
    state.recipes.forEach(function (x) { if (x.id === editingId) r = x; });
    if (!r) { $('formError').textContent = 'That recipe no longer exists.'; return false; }
    Object.keys(d).forEach(function (k) { r[k] = d[k]; });
    r.sample = false;
    selectedId = r.id; scaleServings = r.servings;
  } else {
    var created = Object.assign({}, d, { id: state.nextId++, favourite: false, sample: false, createdAt: Date.now() });
    state.recipes.unshift(created);
    selectedId = created.id; scaleServings = created.servings;
  }
  editingId = null;
  $('formPanel').hidden = true;
  saveState(); renderAll();
  return true;
}

/* ---------- timer ---------- */
var timer = { total: 0, left: 0, handle: null, running: false };
function timerRender() {
  var m = Math.floor(timer.left / 60), s = timer.left % 60;
  $('timerFace').textContent = (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  $('timerProgress').style.width = timer.total > 0
    ? Math.round((timer.total - timer.left) / timer.total * 100) + '%' : '0%';
}
function timerStop(msg) {
  if (timer.handle) clearInterval(timer.handle);
  timer.handle = null; timer.running = false;
  if (msg) $('timerMsg').textContent = msg;
}
function timerBeep() {
  try {
    var Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    var ctx = new Ctx(), osc = ctx.createOscillator(), gain = ctx.createGain();
    osc.frequency.value = 880; gain.gain.value = 0.12;
    osc.connect(gain); gain.connect(ctx.destination);
    osc.start(); osc.stop(ctx.currentTime + 0.7);
  } catch (e) { /* sound is optional */ }
}
function timerStart() {
  if (!timer.running && timer.left <= 0) {
    var mins = Number($('timerMin').value), secs = Number($('timerSec').value);
    if (!isFinite(mins) || !isFinite(secs) || mins < 0 || mins > 240 || secs < 0 || secs > 59 ||
        Math.floor(mins) !== mins || Math.floor(secs) !== secs) {
      $('timerMsg').textContent = 'Enter minutes 0 to 240 and seconds 0 to 59.';
      return false;
    }
    timer.total = mins * 60 + secs;
    timer.left = timer.total;
    if (timer.total <= 0) { $('timerMsg').textContent = 'Set a time above zero first.'; return false; }
  }
  timerStop();
  timer.running = true;
  $('timerMsg').textContent = 'Timer running.';
  timer.handle = setInterval(function () {
    timer.left -= 1;
    if (timer.left <= 0) {
      timer.left = 0; timerRender();
      timerStop('Time up. Check your dish.');
      timerBeep();
      return;
    }
    timerRender();
  }, 1000);
  timerRender();
  return true;
}

/* ---------- export / import / download ---------- */
function downloadText(filename, text, type) {
  try {
    var blob = new Blob([text], { type: type || 'text/plain' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 500);
    return true;
  } catch (e) { return false; }
}
function importRecipes(text) {
  var parsed;
  try { parsed = JSON.parse(text); } catch (e) { return { ok: false, error: 'File is not valid JSON.' }; }
  var list = Array.isArray(parsed) ? parsed : parsed.recipes;
  if (!Array.isArray(list) || list.length === 0) return { ok: false, error: 'No recipes found in that file.' };
  var added = 0, skipped = 0;
  list.slice(0, 200).forEach(function (item) {
    if (!item || typeof item !== 'object') { skipped++; return; }
    var d = {
      title: String(item.title || '').trim().slice(0, 80),
      category: String(item.category || 'Main Course').slice(0, 40),
      cuisine: String(item.cuisine || '').trim().slice(0, 40),
      diet: item.diet, time: Number(item.time), servings: Number(item.servings),
      difficulty: ['Easy', 'Medium', 'Hard'].indexOf(item.difficulty) >= 0 ? item.difficulty : 'Easy',
      rating: Number(item.rating) || 4,
      ingredients: Array.isArray(item.ingredients) ? item.ingredients.filter(function (i) {
        return i && i.name && Number(i.qty) > 0 && i.unit;
      }).map(function (i) {
        return { name: String(i.name).slice(0, 60), qty: Number(i.qty), unit: String(i.unit).slice(0, 20) };
      }) : [],
      steps: Array.isArray(item.steps) ? item.steps.map(String).filter(Boolean).slice(0, 40) : [],
      notes: String(item.notes || '').slice(0, 400)
    };
    if (validateRecipe(d).length) { skipped++; return; }
    state.recipes.unshift(Object.assign({}, d, {
      id: state.nextId++, favourite: !!item.favourite, sample: false, createdAt: Date.now() + added
    }));
    added++;
  });
  if (added) { saveState(); renderAll(); }
  return { ok: added > 0, added: added, skipped: skipped,
    error: added ? '' : 'No valid recipe in that file. Skipped ' + skipped + '.' };
}

/* ---------- wiring ---------- */
['search', 'filterCategory', 'filterCuisine', 'filterDiet', 'filterTime', 'sortBy', 'favOnly'].forEach(function (id) {
  $(id).addEventListener('input', renderGrid);
  $(id).addEventListener('change', renderGrid);
});
$('btnClearFilters').addEventListener('click', function () {
  $('search').value = ''; $('filterCategory').value = ''; $('filterCuisine').value = '';
  $('filterDiet').value = ''; $('filterTime').value = ''; $('sortBy').value = 'newest';
  $('favOnly').checked = false; renderGrid();
});
$('btnNew').addEventListener('click', function () { openForm(null); });
$('btnCancelForm').addEventListener('click', function () { $('formPanel').hidden = true; editingId = null; });
$('recipeForm').addEventListener('submit', function (e) { e.preventDefault(); saveRecipeFromForm(); });
$('btnEdit').addEventListener('click', function () { var r = selectedRecipe(); if (r) openForm(r); });
$('btnDelete').addEventListener('click', function () {
  var r = selectedRecipe();
  if (!r) return;
  if (!window.confirm('Delete "' + r.title + '"? This cannot be undone.')) return;
  state.recipes = state.recipes.filter(function (x) { return x.id !== r.id; });
  selectedId = state.recipes.length ? state.recipes[0].id : null;
  scaleServings = state.recipes.length ? state.recipes[0].servings : null;
  saveState(); renderAll();
});
$('btnFav').addEventListener('click', function () {
  var r = selectedRecipe();
  if (!r) return;
  r.favourite = !r.favourite;
  saveState(); renderAll();
});
$('btnScaleUp').addEventListener('click', function () {
  if (scaleServings < 50) { scaleServings += 1; renderDetail(); }
});
$('btnScaleDown').addEventListener('click', function () {
  if (scaleServings > 1) { scaleServings -= 1; renderDetail(); }
});
$('btnToShop').addEventListener('click', function () {
  var r = selectedRecipe();
  if (!r) return;
  var additions = r.ingredients.map(function (i) {
    return { name: i.name, qty: scaleQty(i.qty, r.servings, scaleServings), unit: i.unit };
  });
  state.shopping = mergeShopping(state.shopping, additions);
  saveState(); renderShopping();
  $('shopCount').textContent = state.shopping.length + ' items - added from ' + r.title;
});
$('btnShopClearDone').addEventListener('click', function () {
  state.shopping = state.shopping.filter(function (i) { return !i.done; });
  saveState(); renderShopping();
});
$('btnShopDownload').addEventListener('click', function () {
  if (!state.shopping.length) { $('shopEmpty').hidden = false; return; }
  var text = 'Shopping list - Recipe Manager Pro\n\n' + state.shopping.map(function (i) {
    return (i.done ? '[bought] ' : '[ ] ') + formatQty(i.qty) + ' ' + i.unit + ' ' + i.name;
  }).join('\n') + '\n\nBuilt by MITHAIGHAR TOUFIQ\n';
  downloadText('shopping-list.txt', text);
});
$('btnExport').addEventListener('click', function () {
  downloadText('recipes-export.json', JSON.stringify({ recipes: state.recipes }, null, 2), 'application/json');
});
$('importFile').addEventListener('change', function () {
  var file = $('importFile').files && $('importFile').files[0];
  if (!file) return;
  var reader = new FileReader();
  reader.onload = function () {
    var res = importRecipes(String(reader.result || ''));
    $('resultCount').textContent = res.ok
      ? 'Imported ' + res.added + ' recipe(s). Skipped ' + res.skipped + '.'
      : 'Import failed: ' + res.error;
  };
  reader.onerror = function () { $('resultCount').textContent = 'Import failed: could not read that file.'; };
  reader.readAsText(file);
  $('importFile').value = '';
});
$('btnTimerStart').addEventListener('click', timerStart);
$('btnTimerPause').addEventListener('click', function () {
  if (timer.running) timerStop('Timer paused at ' + $('timerFace').textContent + '. Press Start to resume.');
});
$('btnTimerReset').addEventListener('click', function () {
  timerStop('Timer reset.');
  timer.total = 0; timer.left = 0; timerRender();
});

renderAll();
timerRender();

/* exposed for automated checks */
window.App183 = {
  state: function () { return state; },
  escapeHtml: escapeHtml, formatQty: formatQty, scaleQty: scaleQty,
  parseIngredients: parseIngredients, validateRecipe: validateRecipe,
  mergeShopping: mergeShopping, importRecipes: importRecipes,
  selectRecipe: selectRecipe, visibleRecipes: visibleRecipes,
  timerStart: timerStart, timer: timer, saveState: saveState, loadState: loadState
};
