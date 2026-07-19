# Blog Platform (MERN Stack)

A full-stack blog platform where users can sign up, log in, write, edit, and delete blog posts.
Built with **MongoDB, Express.js, React (Vite), Node.js** — JWT-based authentication.



## 📂 Folder Structure

```text
blog-platform/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── postController.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── User.js
│   │   └── Post.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── postRoutes.js
│   ├── .env
│   ├── .gitignore
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   └── axios.js
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   └── PrivateRoute.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── CreatePost.jsx
│   │   │   ├── EditPost.jsx
│   │   │   └── PostDetail.jsx
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env
│   ├── .gitignore
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── screenshots/
│   ├── homepage.png
│   ├── loginpage.png
│   ├── newpost.png
│   └── viewpost.png
└── README.md
```
## Prerequisites

- **Node.js** v18+ and npm installed (check with `node -v` and `npm -v`)
- A **MongoDB** database — either:
  - Local MongoDB installed (`mongod` running on `mongodb://localhost:27017`), or
  - A free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register) cluster (recommended)

## 1. Backend Setup

```bash
cd blog-platform/backend
npm install
```

This installs: `express`, `mongoose`, `bcryptjs`, `jsonwebtoken`, `cors`, `dotenv`, and `nodemon` (dev).

Create your `.env` file:

```bash
cp .env.example .env
```

Edit `.env` and fill in your actual values:

```
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/blogPlatform
JWT_SECRET=replace_with_a_long_random_secret_string
CLIENT_URL=http://localhost:5173
```

- If using **local MongoDB** instead of Atlas: `MONGO_URI=mongodb://localhost:27017/blogPlatform`
- `JWT_SECRET` can be any long random string (e.g. generate one with `openssl rand -hex 32`)

Run the backend:

```bash
npm run dev
```

You should see:
```
MongoDB connected: ...
Server running on port 5000
```

Test it's alive by visiting `http://localhost:5000` in your browser — you should see a JSON message.

## 2. Frontend Setup

Open a **new terminal**:

```bash
cd blog-platform/frontend
npm install
```

This installs: `react`, `react-dom`, `react-router-dom`, `axios`, and Vite tooling.

Create your `.env` file:

```bash
cp .env.example .env
```

Default contents (edit only if your backend runs on a different port):
```
VITE_API_URL=http://localhost:5000/api
```

Run the frontend:

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.
## 📸 Screenshots

### 🏠 Home Page

![Home Page](./screenshots/homepage.png)

---

### 🔐 Login Page

![Login Page](./screenshots/loginpage.png)

---

### ✍️ Create New Post

![Create New Post](./screenshots/newpost.png)

---

### 📖 View Blog Post

![View Blog Post](./screenshots/viewpost.png)

---

## 3. Using the App

1. Go to `/register`, create an account.
2. You'll be logged in automatically (JWT stored in `localStorage`).
3. Click **New Post** to write a blog post (with optional comma-separated tags).
4. View all posts on the home page, click a post to read the full content.
5. If you're the author, you'll see **Edit** and **Delete** buttons on that post.

## API Reference

| Method | Endpoint          | Auth required | Description              |
|--------|-------------------|----------------|--------------------------|
| POST   | /api/auth/register | No            | Register new user        |
| POST   | /api/auth/login    | No            | Login, returns JWT       |
| GET    | /api/auth/me       | Yes           | Get current user profile |
| GET    | /api/posts          | No           | List all posts           |
| GET    | /api/posts/:id       | No          | Get single post           |
| POST   | /api/posts           | Yes          | Create post                |
| PUT    | /api/posts/:id       | Yes (author) | Update post                |
| DELETE | /api/posts/:id       | Yes (author) | Delete post                |

## Notes / Possible Extensions

- Add pagination on the home page for large numbers of posts.
- Add rich text editing (e.g. React Quill) instead of plain textarea.
- Add comments as a sub-resource (ties in with project #13 from your list).
- Deploy backend to Render/Railway and frontend to Vercel/Netlify; update `CLIENT_URL` and `VITE_API_URL` accordingly.
