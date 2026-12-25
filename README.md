# 183-recipe-manager-pro - Recipe Manager Pro

Real Node.js backend for recipes CRUD, search and shopping list scaling. Express serves the frontend from `public/`
and a REST API backed by a JSON file store (`data.json`, auto-created with
seed data on first start). Sample seed data is demo data only; bookings made
through the API are stored locally in `data.json`, no real payment is taken.

Built by MITHAIGHAR TOUFIQ

## How to run

```bash
npm install
npm start
```

Then open http://localhost:3000 in your browser.
Set a different port with the `PORT` environment variable, for example
`PORT=4000 npm start`.

## API endpoints

- GET /health
- GET /api/recipes (filters: category, cuisine, diet, favourite=true, maxTime, q; sort=quickest|rating|name)
- GET /api/recipes/:id
- POST /api/recipes
- PUT /api/recipes/:id
- PATCH /api/recipes/:id/favourite
- DELETE /api/recipes/:id
- POST /api/shopping-list  body: {"items":[{"recipeId":1,"servings":8}]}

Validation errors return HTTP 400, missing records return 404, and conflicts
(duplicate records, sold-out tiers, taken seats, fully booked rooms) return 409.

## Example requests

```bash
curl http://localhost:3000/api/recipes
curl -X POST http://localhost:3000/api/recipes -H "Content-Type: application/json" -d '{"title":"Jeera Rice","category":"Bread and Rice","cuisine":"North Indian","diet":"veg","time":20,"servings":2,"ingredients":[{"name":"Rice","qty":1,"unit":"cup"}],"steps":["Cook rice with jeera tadka."]}'
```

## Notes

- Data is stored in `data.json` next to `server.js`. Delete that file to reset
  back to the seed data. It is listed in `.gitignore`, along with `node_modules`.
- The frontend in `public/` is the original project UI.
