# Homework 8 — Express.js Authentication & State Management

**INF 653 Back-end Web Development | Spring 2026**

A server-side web application demonstrating user authentication, session persistence, and client-side state management using signed cookies.

## Features

- **Session-based authentication** via `express-session`
- **Protected routes** using custom auth middleware
- **Dark/Light mode toggle** persisted with signed, `httpOnly` cookies
- **Handlebars** templating with a shared layout
- **Minimalist UI** with CSS variables for theming

## Setup

```bash
npm install
npm start
```

Then open [http://localhost:3000](http://localhost:3000).

## Credentials

| Username | Password |
|---|---|
| `admin` | `password123` |
| `student_dev` | `dev_password` |

## Project Structure

```
├── app.js              # Main server (routes, middleware, auth logic)
├── views/
│   ├── layout.hbs      # Main HTML layout
│   ├── login.hbs       # Login form
│   └── profile.hbs     # Protected profile page
├── public/
│   └── style.css       # Light/dark theme styles
└── package.json
```

## Routes

| Method | Route | Description |
|--------|-------|-------------|
| `GET` | `/` | Redirects to `/profile` |
| `GET` | `/login` | Login page |
| `POST` | `/login` | Authenticate user |
| `GET` | `/logout` | Destroy session & redirect |
| `GET` | `/profile` | Protected — shows user info |
| `GET` | `/toggle-theme` | Toggles light/dark cookie |

## Tech Stack

- **Framework:** Express.js
- **Template Engine:** Handlebars (`hbs`)
- **Middleware:** `express-session`, `cookie-parser`
- **Security:** Signed cookies, `httpOnly` flag, session secrets
