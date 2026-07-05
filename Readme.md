# Ecommerce Backend

Simple MERN-stack ecommerce backend (Express + MongoDB) providing user, product, order, and upload APIs.

## Features
- User authentication (JWT)
- Product CRUD
- Order creation and listing
- File upload endpoint for product images

## Prerequisites
- Node.js (16+ recommended)
- MongoDB (local or Atlas)

## Environment
Create a `.env` file in the project root with the following variables:

```
MONGO_URI=<your mongo connection string>
JWT_SECRET=<your jwt secret>
PORT=5000
NODE_ENV=development
```

## Install

```bash
npm install
```

## Run

- Development (auto-restart with nodemon if available):

```bash
npx nodemon server.js
```

- Or run directly:

```bash
node server.js
```

## API Overview

- Auth / Users: `/api/users` — register, login, profile
- Products: `/api/products` — list, get, create, update, delete
- Orders: `/api/orders` — create order, get order(s)
- Uploads: `/api/upload` — POST file uploads (images)

Check the route files in the `routes/` folder for full endpoint details and expected request bodies.

## Project Structure

- `server.js` — app entry
- `config/db.js` — MongoDB connection
- `controllers/` — request handlers
- `models/` — Mongoose schemas
- `routes/` — Express routes
- `middleware/` — auth & upload middleware
- `uploads/` — stored uploaded files

## Uploads
Uploads are saved to the `uploads/` folder. Ensure the folder exists and is writable.

## Contributing
Open an issue or submit a pull request. Keep changes small and focused.

## License
MIT
