# #183 Recipe Manager Pro - Advanced

A complete offline recipe manager: browse, search, scale servings, cook with a timer, and build a shopping list. Part of Boss's 280-project plan (Advanced #153-200).

Built by MITHAIGHAR TOUFIQ

## How to run

Double-click `index.html`. It works fully offline from `file://` - no server, no internet, no build step.

## Features

- 8 seeded sample recipes (clearly labelled "Sample"), Indian home-cooking focused: biryani, paneer butter masala, masala dosa, dal tadka, egg curry, masala chai, pulao, gulab jamun.
- Full CRUD: add, edit and delete recipes with validation (title, cuisine, diet, time 1-600 minutes, servings 1-50, rating 1-5, at least one ingredient and one step). Ingredient lines use a simple `name | quantity | unit` format and bad lines are reported by line number.
- Search by title, cuisine, category or ingredient; filter by category, cuisine, veg / non-veg / contains egg, maximum time and favourites; sort by newest, name, quickest or rating.
- Serving scaler: increase or decrease servings (1-50) and every ingredient quantity rescales proportionally with clean decimal formatting.
- Shopping list: add a recipe's scaled ingredients in one click; identical name-plus-unit items merge into one line; tick items off, remove them, clear ticked items, or download the list as a text file.
- Cooking timer: minutes and seconds input with validation, start / pause / resume / reset, progress bar and an optional beep at zero.
- Favourites, header dashboard stats (total, veg count, favourites, average time).
- Export all recipes as JSON and import recipes back from a JSON file, with per-recipe validation and a skipped count for invalid entries.
- All user text is HTML-escaped before rendering, so recipe titles cannot inject markup.
- Persistence in `localStorage`, guarded with try/catch so the app still works from `file://` or private mode (falls back to in-memory for the session).

## Architecture

- `index.html` - semantic layout, inline SVG logo, no external assets.
- `style.css` - warm kitchen theme (deep green, cream, terracotta, gold), responsive single-column layout under 900px.
- `script.js` - vanilla JavaScript, no libraries. Pure helpers (`scaleQty`, `parseIngredients`, `validateRecipe`, `mergeShopping`, `escapeHtml`) are separated from DOM rendering and exposed as `window.App183` for automated checks.

## Honest limits

- Sample recipes are demo data with approximate quantities - always adjust salt, chilli and cooking times to your taste and stove.
- Data is stored only in this browser on this device. Clearing browser data deletes your recipes; use Export JSON as a backup.
- The timer beep depends on browser audio permission and may be silent in some browsers; the on-screen "Time up" message always shows.
- No nutrition calculation, no photos, no cloud sync - by design, everything stays offline and private.
