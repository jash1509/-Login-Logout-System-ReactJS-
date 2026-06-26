# ReactJS Assignment 13 — Login / Logout System

A secure, high-performance **Login / Logout System** built with ReactJS where only authenticated users can access protected pages. The application utilizes a modern flat architecture, routing separation, Context API for state management, Axios for API communication, and strict environment configuration.

---

## Project Overview

This project implements a secure frontend client application that manages session states using React Context and React Router v6+. It communicates with the ReqRes authentication backend endpoint using an abstraction layer (services), stores JSON Web Tokens (JWT) in local storage, handles client-side form validation (email format verification and minimum password length constraints), and provides protected route wrappers that redirect unauthorized users back to the authentication screen.

---

## Features

- **User Authentication** — Secure login and logout with session persistence in `localStorage`.
- **Protected Routes** — `/dashboard` and `/profile` are restricted; unauthorized access redirects to `/login`.
- **App Routing Separation** — Application routing is isolated inside `src/routes/AppRoutes.jsx` to keep the root entrypoint clean.
- **Context API** — Core authentication states (`user`, `token`, `isAuthenticated`, `loading`) are accessible application-wide via `AuthContext`.
- **Environment API Integration** — Seamless URL configuration via `.env` utilizing `VITE_AUTH_API`.
- **Rigorous Form Validation** — Checks for valid email formats and minimum 6-character passwords on the client before triggering API queries.
- **Show / Hide Password** — Dynamic toggling of password input visibility.
- **Enhanced Dashboard** — Renders user email, real-time login timestamp, and a dedicated local logout action.
- **Profile View** — Displays details of the logged-in user (name, email, role) with fallback options.
- **Dynamic Navbar** — Navigation links adapt dynamically to show context-relevant items (e.g. Dashboard/Profile/Logout when logged in, Login when logged out).
- **Premium Aesthetics** — Vibrant dark mode with glassmorphism cards, blur backdrop filter, animated background orbs, and transition animations.

---

## Folder Structure

```
login-system/
│
├── public/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── Button.jsx
│   │   ├── Button.css
│   │   ├── ErrorMessage.jsx
│   │   ├── ErrorMessage.css
│   │   ├── InputField.jsx
│   │   ├── InputField.css
│   │   ├── Loader.jsx
│   │   ├── Loader.css
│   │   ├── Navbar.jsx
│   │   ├── Navbar.css
│   │   ├── ProtectedRoute.jsx
│   │   └── ProtectedRoute.css
│   │
│   ├── context/
│   │   └── AuthContext.jsx
│   │
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── Dashboard.css
│   │   ├── Login.jsx
│   │   ├── Login.css
│   │   ├── Profile.jsx
│   │   ├── Profile.css
│   │   ├── NotFound.jsx
│   │   └── NotFound.css
│   │
│   ├── services/
│   │   └── authService.js
│   │
│   ├── routes/
│   │   └── AppRoutes.jsx
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── .env
├── package.json
└── README.md
```

---

## Installation

### Prerequisites

- **Node.js** ≥ 18
- **npm** ≥ 9

### Instructions

1. Clone or download the repository to your local directory.
2. Navigate to the project root:
   ```bash
   cd 13
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the local Vite development server:
   ```bash
   npm run dev
   ```
   Open **http://localhost:5173** in your browser.

5. To test a production build:
   ```bash
   npm run build
   ```

---

## Environment Variables

The project contains a `.env` file in the root directory:

```env
VITE_AUTH_API=https://reqres.in/api
```

- `VITE_AUTH_API` dictates the backend endpoint URL. The app pulls this value using `import.meta.env.VITE_AUTH_API` to avoid hardcoding.

---

## Technologies Used

- **ReactJS (Vite)** — Frontend library and build toolchain.
- **React Router DOM v7** — Client-side declarative routing.
- **Context API** — Centralized authentication state management.
- **Axios** — Promise-based HTTP client for API request integration.
- **Vanilla CSS3** — Core custom designs, custom styling tokens, variables, keyframe animations, and glassmorphism styling.

---

## Login Credentials

### ReqRes Backend API Account
- **Email:** `eve.holt@reqres.in`
- **Password:** `cityslicka`
*(Requires active internet connection. Returns valid token: `QpwL5tke4Pnpja7X4`)*

### Local Mock Accounts
- **Email:** `admin@example.com`
- **Password:** *any password (minimum 6 characters)*
- **Email:** `jashbarot@gmail.com`
- **Password:** *any password (minimum 6 characters)*

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Runs the app in development mode with HMR |
| `npm run build` | Builds the app for production in the `dist` directory |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Runs ESLint utility checks to ensure code standards |

---

## Future Improvements

1. **Axios Interceptors** — Integrate global HTTP request/response headers to attach tokens automatically.
2. **Remember Me** — Add an optional checkbox to persist session states using long-term tokens.
3. **Toast Notifications** — Replace default form errors with animated micro-toast alerts.
4. **Loading Skeletons** — Display skeleton states on `/dashboard` and `/profile` cards instead of full-screen loader screen.

---

## Testing Checklist

- [x] **Login works successfully** — Authenticating with `eve.holt@reqres.in` retrieves token and navigates.
- [x] **Invalid login shows error** — Triggers clear messages for missing inputs or short passwords.
- [x] **Dashboard is protected** — Direct visits to `/dashboard` redirect unauthenticated traffic to `/login`.
- [x] **Profile is protected** — Direct visits to `/profile` redirect unauthenticated traffic to `/login`.
- [x] **Refresh keeps login** — State is successfully recovered from localStorage `token` and `user` keys on app mount.
- [x] **Logout redirects correctly** — Logging out clears session credentials and forces redirect to `/login`.
- [x] **Environment variables work** — Pulls endpoints from VITE_AUTH_API environment config.
- [x] **Mobile responsive** — Optimized UI columns, stats, navigation links, and grids for all viewport widths.
- [x] **No console errors** — Clean compilation, building, and running.
