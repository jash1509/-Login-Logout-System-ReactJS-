# Login / Logout System — ReactJS

> A secure, high-performance **Login / Logout System** built with **React 19 + Vite 8** where only authenticated users can access protected pages.

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![React Router](https://img.shields.io/badge/React%20Router-v7-CA4245?logo=reactrouter&logoColor=white)](https://reactrouter.com/)
[![Axios](https://img.shields.io/badge/Axios-1.x-5A29E4?logo=axios&logoColor=white)](https://axios-http.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

---

## 📌 Project Overview

This project implements a secure frontend client that manages session states using **React Context API** and **React Router v7**. It communicates with the [ReqRes](https://reqres.in/) mock authentication backend, stores JSON Web Tokens (JWT) in `localStorage`, handles client-side form validation, and provides protected route wrappers that redirect unauthorized users back to the login screen.

**GitHub Repository:** [https://github.com/jash1509/-Login-Logout-System-ReactJS-](https://github.com/jash1509/-Login-Logout-System-ReactJS-)

---

## ✨ Features

| Feature | Description |
| :--- | :--- |
| 🔐 **User Authentication** | Secure login and logout with session persistence via `localStorage` |
| 🛡️ **Protected Routes** | `/dashboard` and `/profile` redirect unauthenticated users to `/login` |
| 🗂️ **Routing Separation** | App routing isolated in `src/routes/AppRoutes.jsx` for a clean root entrypoint |
| ⚡ **Context API** | Global auth state (`user`, `token`, `isAuthenticated`, `loading`) via `AuthContext` |
| 🌐 **Environment Config** | Backend URL injected via `VITE_AUTH_API` in `.env` — no hardcoding |
| ✅ **Form Validation** | Valid email format + minimum 6-character password enforced client-side |
| 👁️ **Show / Hide Password** | Dynamic password visibility toggle on login form |
| 📊 **Enhanced Dashboard** | Displays user email, real-time login timestamp, and a dedicated logout action |
| 👤 **Profile View** | Shows logged-in user details (name, email, role) with graceful fallbacks |
| 🔗 **Dynamic Navbar** | Links adapt based on auth state (Login vs Dashboard / Profile / Logout) |
| 🎨 **Premium Aesthetics** | Dark mode, glassmorphism cards, animated background orbs, and smooth transitions |
| 📱 **Fully Responsive** | Optimized layouts for all screen sizes |

---

## 📁 Folder Structure

```
Login  Logout System (ReactJS)/
│
├── public/
│   ├── favicon.svg
│   └── icons.svg
│
├── src/
│   ├── components/
│   │   ├── Button.jsx / Button.css
│   │   ├── ErrorMessage.jsx / ErrorMessage.css
│   │   ├── InputField.jsx / InputField.css
│   │   ├── Loader.jsx / Loader.css
│   │   ├── Navbar.jsx / Navbar.css
│   │   └── ProtectedRoute.jsx / ProtectedRoute.css
│   │
│   ├── context/
│   │   └── AuthContext.jsx
│   │
│   ├── pages/
│   │   ├── Dashboard.jsx / Dashboard.css
│   │   ├── Login.jsx / Login.css
│   │   ├── Profile.jsx / Profile.css
│   │   └── NotFound.jsx / NotFound.css
│   │
│   ├── routes/
│   │   └── AppRoutes.jsx
│   │
│   ├── services/
│   │   └── authService.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── .env
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## 🚀 Installation

### Prerequisites

- **Node.js** ≥ 18
- **npm** ≥ 9

### Steps

1. **Clone the repository:**
   ```bash
   git clone https://github.com/jash1509/-Login-Logout-System-ReactJS-.git
   ```

2. **Navigate into the project folder:**
   ```bash
   cd "Login  Logout System (ReactJS)"
   ```

3. **Install dependencies:**
   ```bash
   npm install
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open **[http://localhost:5173](http://localhost:5173)** in your browser.

5. *(Optional)* **Build for production:**
   ```bash
   npm run build
   ```

---

## 🔧 Environment Variables

Create a `.env` file in the project root (already included):

```env
VITE_AUTH_API=https://reqres.in/api
```

| Variable | Purpose |
| :--- | :--- |
| `VITE_AUTH_API` | Base URL of the authentication backend endpoint |

The value is accessed via `import.meta.env.VITE_AUTH_API` inside the app — no hardcoded URLs.

---

## 🛠️ Technologies Used

| Technology | Version | Role |
| :--- | :--- | :--- |
| **React** | 19 | Frontend UI library |
| **Vite** | 8 | Build tool & dev server with HMR |
| **React Router DOM** | v7 | Client-side declarative routing |
| **Axios** | 1.x | Promise-based HTTP client |
| **Context API** | (built-in) | Centralized authentication state |
| **Vanilla CSS3** | — | Custom styling, animations, glassmorphism |

---

## 🔑 Login Credentials

### ReqRes API (Live)
| Field | Value |
| :--- | :--- |
| **Email** | `eve.holt@reqres.in` |
| **Password** | `cityslicka` |
| **Token returned** | `QpwL5tke4Pnpja7X4` |

> Requires an active internet connection.

### Local Mock Accounts
| Email | Password |
| :--- | :--- |
| `admin@example.com` | any password ≥ 6 characters |
| `jashbarot@gmail.com` | any password ≥ 6 characters |

---

## 📜 Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite dev server with Hot Module Replacement |
| `npm run build` | Bundles the app for production into `dist/` |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Runs ESLint to enforce code quality standards |

---

## 🔭 Future Improvements

1. **Axios Interceptors** — Attach JWT tokens to every outgoing request automatically.
2. **Remember Me** — Persist session using long-lived tokens with an optional checkbox.
3. **Toast Notifications** — Replace inline form errors with animated micro-toast alerts.
4. **Loading Skeletons** — Show skeleton states on Dashboard/Profile instead of a full-screen loader.
5. **Refresh Token Flow** — Auto-renew expired tokens without forcing re-login.

---

## ✅ Testing Checklist

- [x] **Login works** — `eve.holt@reqres.in` retrieves a token and navigates to dashboard
- [x] **Invalid login shows error** — Clear messages for missing input or short passwords
- [x] **Dashboard is protected** — Direct visits to `/dashboard` redirect to `/login`
- [x] **Profile is protected** — Direct visits to `/profile` redirect to `/login`
- [x] **Refresh keeps session** — State recovered from `localStorage` on app mount
- [x] **Logout redirects** — Clears credentials and forces redirect to `/login`
- [x] **Environment variables work** — Endpoint pulled from `VITE_AUTH_API`
- [x] **Mobile responsive** — UI optimized across all viewport widths
- [x] **No console errors** — Clean dev build and production bundle

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
