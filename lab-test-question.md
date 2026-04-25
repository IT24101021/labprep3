# Web Technologies: MERN Stack Lab Test Practice

## Scenario

You are given a starter MERN **Item Manager** project. The existing application already supports basic CRUD operations for items.

The current item fields are:

- `name` / Item Name
- `category`
- `price`
- `description`

Your task is to extend the full MERN flow by adding a new field called:

```txt
discountPercentage
```

Example values:

```txt
0, 5, 10, 15, 25
```

## Time Limit

2 Hours

## Total Marks

100 Marks

---

# Part 1: Setup and Local Run — 15 Marks

## Task 1.1: Install Dependencies — 5 Marks

Install backend dependencies:

```bash
cd backend
npm install
```

Install frontend dependencies:

```bash
cd frontend
npm install
```

## Task 1.2: Environment Setup — 5 Marks

Create a `.env` file inside the `backend` folder using `.env.example`.

Example:

```env
MONGO_URI=your_mongodb_atlas_connection_string
PORT=5000
CLIENT_URL=http://localhost:5173
```

Create a `.env` file inside the `frontend` folder using `.env.example`.

Example:

```env
VITE_API_URL=http://localhost:5000/api/items
```

## Task 1.3: Run Locally — 5 Marks

Run backend:

```bash
cd backend
npm run dev
```

Run frontend:

```bash
cd frontend
npm run dev
```

Test whether the project can add, view, update, and delete items locally.

---

# Part 2: Backend Field Extension — 25 Marks

## Task 2.1: Add New Field to Mongoose Model — 10 Marks

Open:

```txt
backend/models/Item.js
```

Add the new field:

```txt
discountPercentage
```

Field requirements:

```txt
Type: Number
Required: true
Minimum value: 0
Maximum value: 100
```

Expected idea:

```txt
Each item should store the discount percentage given for that item.
Example: Laptop with 10% discount.
```

## Task 2.2: Make Backend Save New Field — 10 Marks

Open:

```txt
backend/routes/itemRoutes.js
```

Check the following routes:

```txt
POST /api/items
PUT /api/items/:id
```

Make sure the backend accepts and saves `discountPercentage` when:

- adding a new item
- editing/updating an existing item

## Task 2.3: Test Backend API — 5 Marks

Use Postman or the frontend to test adding an item with a discount percentage.

Sample request body:

```json
{
  "name": "Laptop",
  "category": "Electronics",
  "price": 150000,
  "description": "Dell i5 laptop",
  "discountPercentage": 10
}
```

Expected result:

```txt
Item should be saved successfully in MongoDB Atlas with discountPercentage.
```

---

# Part 3: Frontend Field Extension — 30 Marks

## Task 3.1: Add Discount Percentage to Form — 10 Marks

Open:

```txt
frontend/src/App.jsx
```

Update the form state to include:

```txt
discountPercentage
```

Add a new input field in the Add/Edit Item form:

```txt
Discount Percentage
```

The field must be required.

Valid range:

```txt
0 to 100
```

## Task 3.2: Send Discount Percentage to Backend — 5 Marks

When the user clicks:

```txt
Add Item
```

or

```txt
Update Item
```

the frontend must send `discountPercentage` together with the other item details.

The data sent to backend should include:

```txt
name
category
price
description
discountPercentage
```

## Task 3.3: Show Discount Percentage in Table — 10 Marks

Update the item table to display the new field.

The table should show:

```txt
Item
Category
Price
Description
Discount %
Actions
```

## Task 3.4: Edit Discount Percentage — 5 Marks

When the user clicks the **Edit** button:

```txt
The selected item’s discount percentage should appear in the form.
The user should be able to update the discount percentage.
After clicking Update Item, the changed discount percentage should save to MongoDB.
```

---

# Part 4: MongoDB Atlas Verification — 10 Marks

Add at least 2 items from the frontend.

Example:

```txt
Item 1:
Name: Laptop
Category: Electronics
Price: 150000
Description: Dell laptop
Discount Percentage: 10

Item 2:
Name: T-Shirt
Category: Clothing
Price: 2500
Description: Cotton T-shirt
Discount Percentage: 15
```

Then open MongoDB Atlas and verify that each document contains:

```txt
name
category
price
description
discountPercentage
```

Take a screenshot of the MongoDB collection.

---

# Part 5: Deployment — 15 Marks

## Task 5.1: Deploy Backend — 5 Marks

Deploy backend using:

```txt
Render
Railway
or another free backend hosting platform
```

Add backend environment variable:

```env
MONGO_URI=your_mongodb_atlas_connection_string
```

Save the deployed backend URL.

Example:

```txt
https://mern-item-backend.onrender.com
```

## Task 5.2: Deploy Frontend — 5 Marks

Deploy frontend using:

```txt
Vercel
Netlify
or another free frontend hosting platform
```

Update frontend environment variable:

```env
VITE_API_URL=https://your-backend-url.onrender.com/api/items
```

After changing environment variables, redeploy frontend.

## Task 5.3: Test Deployed System — 5 Marks

From the deployed frontend, test:

```txt
Add item with discount percentage
View discount percentage in table
Edit discount percentage
Delete item
Check MongoDB Atlas data
```

---

# Part 6: GitHub and Submission — 5 Marks

## Task 6.1: GitHub Repository — 3 Marks

Push your completed project to a **public GitHub repository**.

Do not push:

```txt
node_modules
.env
dist
```

## Task 6.2: Create SUBMISSION.md — 2 Marks

Create a file in the root folder:

```txt
SUBMISSION.md
```

Add:

```md
# MERN Item Manager Lab Test Submission

## Frontend URL
Paste deployed frontend link here

## Backend URL
Paste deployed backend link here

## GitHub Repository
Paste public GitHub repo link here

## Screenshot 1: Working UI
Add screenshot showing discount percentage in the item table.

## Screenshot 2: MongoDB Atlas
Add screenshot showing saved discountPercentage field in MongoDB collection.

## Screenshot 3: Deployment Proof
Add screenshot showing successful frontend/backend deployment.
```

---

# Final Functional Checklist

Before submitting, make sure:

```txt
Backend runs locally
Frontend runs locally
MongoDB Atlas connected
discountPercentage saves to database
discountPercentage displays in frontend table
discountPercentage appears during edit
Update works
Delete works
GitHub repo is public
Backend is deployed
Frontend is deployed
Deployed frontend uses deployed backend API URL
```
