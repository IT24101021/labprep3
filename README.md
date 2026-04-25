# MERN Item Manager - Discount Percentage Lab Practice

This is a simple MERN lab test practice project.

The project already has CRUD for these existing item fields:

- Item Name (`name`)
- Category (`category`)
- Price (`price`)
- Description (`description`)

Your practice task is to add a new field through the full MERN flow:

```txt
discountPercentage
```

Read the full question here:

```txt
lab-test-question.md
```

---

## Project Structure

```txt
mern-item-manager-discount-lab-practice/
  backend/
    models/Item.js
    routes/itemRoutes.js
    server.js
    .env.example
    package.json
  frontend/
    src/App.jsx
    src/api.js
    src/App.css
    .env.example
    package.json
  lab-test-question.md
```

---

## Existing Features

- Add item
- View all items
- Update item
- Delete item
- MongoDB Atlas connection
- Separate React frontend and Express backend
- Deployment-ready environment variables

---

## 1. Setup Backend

Open terminal inside the backend folder:

```bash
cd backend
npm install
```

Create `.env` by copying `.env.example`:

```env
MONGO_URI=your_real_mongodb_atlas_connection_string
PORT=5000
CLIENT_URL=http://localhost:5173
```

Start backend:

```bash
npm run dev
```

Test in browser:

```txt
http://localhost:5000/
http://localhost:5000/api/items
```

---

## 2. Setup Frontend

Open another terminal inside the frontend folder:

```bash
cd frontend
npm install
```

Create `.env` by copying `.env.example`:

```env
VITE_API_URL=http://localhost:5000/api/items
```

Start frontend:

```bash
npm run dev
```

Open:

```txt
http://localhost:5173/
```

---

## 3. Practice Task

Add this field:

```txt
discountPercentage
```

Update:

1. `backend/models/Item.js`
2. `frontend/src/App.jsx` empty form state
3. `frontend/src/App.jsx` Add/Edit form input
4. `frontend/src/App.jsx` submit payload conversion
5. `frontend/src/App.jsx` `handleEdit()`
6. `frontend/src/App.jsx` table heading and row display
7. MongoDB Atlas verification

---

## 4. Important API URL Rule

In local frontend `.env`:

```env
VITE_API_URL=http://localhost:5000/api/items
```

In deployed frontend environment variables:

```env
VITE_API_URL=https://your-backend-url/api/items
```

This project uses the full endpoint because `frontend/src/api.js` exports `API_URL` directly and `App.jsx` calls `fetch(API_URL)`.

---

## 5. GitHub Push

From project root:

```bash
git init
git add .
git commit -m "Initial MERN item manager discount lab practice"
git branch -M main
git remote add origin YOUR_GITHUB_REPO_LINK
git push -u origin main
```

Do not push:

```txt
node_modules
.env
dist
```

---

## 6. Deploy

Backend:

```txt
Root directory: backend
Build command: npm install
Start command: npm start
Environment variable: MONGO_URI
```

Frontend:

```txt
Root directory: frontend
Build command: npm run build
Output directory: dist
Environment variable: VITE_API_URL=https://your-backend-url/api/items
```
