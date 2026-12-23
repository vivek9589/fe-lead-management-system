# InventoTrack — Lead Management System (Frontend)

A modern, role-based **Lead Management / CRM frontend** built with **React 19, TypeScript, Vite, Redux Toolkit, and Tailwind CSS**. It provides separate experiences for **Administrators** and **Sales Users**, with an analytics dashboard, a drag-and-drop sales pipeline, lead management, user administration, and profile management.

The app is branded **InventoTrack** and displays the **Brain Inventory** logo. It talks to a REST backend (see [Configuration](#-configuration)).

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Prerequisites](#-prerequisites)
- [Local Setup](#-local-setup)
- [Running the Project](#-running-the-project)
- [Available Scripts](#-available-scripts)
- [Configuration](#-configuration)
- [Roles & Routes](#-roles--routes)
- [API Overview](#-api-overview)
- [Troubleshooting](#-troubleshooting)
- [License](#-license)

---

## ✨ Features

### Authentication
- Email/password login with JWT (`Bearer` token stored in `localStorage`)
- Forgot password and reset password flows
- Registration page with OTP UI
- Persistent sessions — the app restores the logged-in user on reload
- Automatic logout + toast on `401 Unauthorized` (expired session)
- Role-based route protection

### Admin Dashboard
- KPI/stat cards for leads, conversions, conversion rate, and pipeline value
- Interactive charts powered by **Recharts**:
  - Stacked bar chart (leads generated vs. converted by owner)
  - Combined donut chart (leads and conversions by source)
- Filter by date range and opportunity owner
- Active filter interactions between stats cards and charts

### Sales Pipeline (Kanban)
- Drag-and-drop board with columns: **New → Qualified → Proposition → Won → Rejected**
- Mouse **and** touch drag support (works on tablets/mobile)
- Quick-add lead
- Lead detail dialog with view, create, edit, and delete modes
- Debounced server-side search (name, email, company, opportunity)
- Team-member filter for admins
- Role-aware data: admins see all leads, sales users see only their own

### Users Management (Admin)
- Invite new users by email
- List all users with role/status
- Edit user roles and details
- Delete users
- Active user count

### Profile Management
- Personal info, company info, address, and social links
- Profile photo upload
- Fetch and update user details

### UX / UI
- Responsive layout (desktop + mobile)
- Reusable component library (Radix UI primitives + shadcn-style components)
- Toast notifications via **Sonner**
- Form validation with **React Hook Form + Zod**
- Phone number input with country codes
- Custom Tailwind theme with CSS variables

---

## 🧰 Tech Stack

| Category | Technology |
| --- | --- |
| Framework | React 19 |
| Language | TypeScript 5.9 |
| Build tool | Vite 7 |
| Routing | React Router DOM 7 |
| State management | Redux Toolkit + React Redux |
| Server state | TanStack React Query |
| HTTP client | Axios |
| Styling | Tailwind CSS 3, PostCSS, Autoprefixer |
| UI primitives | Radix UI, shadcn-style components |
| Charts | Recharts |
| Forms & validation | React Hook Form, Zod, `@hookform/resolvers` |
| Icons | Lucide React |
| Notifications | Sonner |
| Dates | date-fns |
| Phone input | react-phone-number-input, react-phone-input-2, libphonenumber-js |
| Linting / formatting | ESLint 9, Prettier |

> **Package manager:** the repo ships with a `package-lock.json`, so **npm** is recommended.

---

## 📁 Project Structure

```
fe-lead-management-system/
├── public/                     # Static assets (logos, background images, favicon)
├── src/
│   ├── app/                    # Redux store & typed hooks
│   │   ├── hooks.ts
│   │   └── store.ts
│   ├── assets/                 # Icons and images bundled by Vite
│   ├── components/
│   │   ├── common/             # Shared primitives (Button, Input, Card, Modal, Table…)
│   │   ├── dashboard/          # StatsCard, charts, setup progress, headers
│   │   ├── layout/             # Sidebar & Header
│   │   ├── leads/              # Lead list
│   │   ├── master/             # Master lead views
│   │   ├── pipeline/           # Kanban board, columns, lead card/dialog, quick add
│   │   └── ui/                 # shadcn-style UI components
│   ├── config/                 # App configuration
│   ├── constants/              # Menu items, colors, dashboard data, setup steps
│   ├── contexts/               # Auth provider (session bootstrap + interceptor)
│   ├── features/               # Redux slices (auth, leads, lead sources, profile)
│   ├── hooks/                  # Custom hooks (toast, mobile, touch drag)
│   ├── layouts/                # AdminLayout, SalesLayout, AuthLayout
│   ├── pages/
│   │   ├── admin/              # Admin dashboard, settings/users, profile
│   │   ├── auth/               # Login, Registration, Forgot/Reset password
│   │   ├── Lead Pages/         # Pipeline page
│   │   └── user/               # User dashboard
│   ├── routes/                 # App, Admin, Sales, Auth routes + ProtectedRoute
│   ├── services/               # Axios API layer (auth, leads, users, profile, dashboard)
│   ├── types/                  # TypeScript types/interfaces
│   ├── utils/                  # Helpers (class names, icon map, transforms)
│   ├── App.tsx                 # Root app + routing
│   ├── main.tsx                # Entry point (Redux + Router providers)
│   └── index.css               # Tailwind + theme tokens
├── index.html
├── package.json
├── tailwind.config.ts
├── postcss.config.js
├── tsconfig*.json
├── vite.config.ts
└── eslint.config.js
```

---

## ✅ Prerequisites

Make sure you have the following installed:

- **Node.js** `20.19+` or `22.12+` (required by Vite 7) — [download](https://nodejs.org/)
- **npm** `10+` (bundled with Node) — or pnpm/yarn if you prefer
- **Git**
- Access to the backend API (see [Configuration](#-configuration))

Verify your versions:

```bash
node -v
npm -v
```

---

## 🚀 Local Setup

1. **Clone the repository**

   ```bash
   git clone <your-repository-url>
   cd fe-lead-management-system
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **(Optional) Point the frontend to your backend**

   The API base URL is currently defined in `src/services/api.ts`. If you are running a local backend, update it there:

   ```ts
   // src/services/api.ts
   export const api = axios.create({
     baseURL: 'http://localhost:8080', // change to your backend URL
     headers: { 'Content-Type': 'application/json' },
     timeout: 30000,
   });
   ```

   See [Configuration](#-configuration) for details.

---

## ▶️ Running the Project

### Development server

```bash
npm run dev
```

Vite starts a hot-reloading dev server, by default at:

**http://localhost:5173**

Open that URL in your browser. You will be redirected to `/login` unless you already have a valid session.

### Production build

```bash
npm run build
```

This runs TypeScript project checks (`tsc -b`) and builds optimized static files into `dist/`.

### Preview the production build locally

```bash
npm run preview
```

This serves the `dist/` folder locally so you can verify the production build.

---

## 📜 Available Scripts

| Script | Command | Description |
| --- | --- | --- |
| `dev` | `vite` | Start the development server with HMR |
| `dev:localhost` | `vite --mode localhost --host 127.0.0.1` | Dev server using `.env.localhost` |
| `dev:ip` | `vite --mode ip --host 0.0.0.0` | Dev server using `.env.ip`, reachable on LAN |
| `build` | `tsc -b && vite build` | Type-check and build for production into `dist/` (uses `.env.production`) |
| `lint` | `eslint .` | Run ESLint across the project |
| `preview` | `vite preview` | Preview the production build locally |

---

## ⚙️ Configuration

| Setting | Location | Current value |
| --- | --- | --- |
| API base URL | Env profile `VITE_API_BASE_URL` | local/IP profiles use `localhost`/LAN IP; production uses `/api` proxy to OCI backend (fallback in `src/services/api.ts`) |
| Auth token storage key | `src/services/api.ts`, `src/features/auth/authSlice.ts` | `authToken` (localStorage) |
| User storage key | `src/contexts/AuthContexts.tsx` | `user` (localStorage) |
| Request timeout | `src/services/api.ts` | `30000 ms` |
| Vite plugins | `vite.config.ts` | React plugin |
| Tailwind theme | `tailwind.config.ts`, `src/index.css` | Custom CRM theme |
| TS path alias | `tsconfig.json` | `@/*` → `./src/*` (declared in TS; configure `resolve.alias` in `vite.config.ts` before using it in imports) |

### Environment profiles

Vite client variables must be prefixed with `VITE_`. The app reads `VITE_API_BASE_URL` at build time. Committed mode profiles:

| File | Purpose | Command | API URL |
| --- | --- | --- | --- |
| `.env.localhost` | Local browser/backend on this machine | `npm run dev:localhost` | `http://localhost:8080` |
| `.env.ip` | Access via LAN IP (phone/other device) | `npm run dev:ip` | `http://192.168.1.204:8080` |
| `.env.production` | Production build / Netlify | `npm run build` | `/` (same origin; Netlify proxies `/api/*` to OCI backend) |
| `.env.example` | Template only | — | `http://localhost:8080` |

`.env.local`, `.env.*.local`, and `.env` are git-ignored for private overrides; the mode profiles above are committed. `netlify.toml` defines the build command (`npm run build`), publish directory (`dist`), Node version, the `/api/*` proxy to the OCI backend, and the SPA rewrite to `index.html` for `BrowserRouter`.

> Do not set `VITE_API_BASE_URL` to `http://92.4.69.110:8080` on Netlify. Netlify serves HTTPS; a direct HTTP API URL causes browser mixed-content blocking. The committed `.env.production` uses `/` (same-origin) and `netlify.toml` proxies the backend route prefixes (`/api/auth/*`, `/lead/*`, `/sales-user/*`, `/analytics/*`) to the OCI backend. The backend already reflected CORS headers in a test, but with the same-origin proxy CORS is no longer a browser concern.

**First login:** Use credentials provisioned by the backend. The app supports two roles — `ADMIN` and `SALES_USER`.

---

## 👥 Roles & Routes

After login, users are routed by role:

### Admin (`ADMIN`)

| Route | Page |
| --- | --- |
| `/admin/dashboard` | Analytics dashboard (all leads) |
| `/admin/pipeline` | CRM pipeline (all leads + team filter) |
| `/admin/settings/users` | User management (invite, edit, delete) |
| `/admin/settings/profile` | Profile settings |

### Sales User (`SALES_USER`)

| Route | Page |
| --- | --- |
| `/sales/dashboard` | Personal analytics dashboard |
| `/sales/my-pipeline` | Personal pipeline (own leads only) |
| `/sales/settings/profile` | Profile settings |

### Public routes

| Route | Page |
| --- | --- |
| `/login` | Login |
| `/register` | Registration |
| `/forget-password` | Forgot password |
| `/reset-password` | Reset password |

Route protection is implemented in `src/routes/ProtectedRoute.tsx`; unauthenticated users are redirected to `/login`, and users are redirected away from routes their role cannot access.

---

## 🔌 API Overview

All requests go through the shared Axios instance in `src/services/api.ts`, which attaches the JWT as `Authorization: Bearer <token>`.

| Service | File | Example endpoints |
| --- | --- | --- |
| Auth | `src/services/authService.ts` | `POST /api/auth/login`, `PUT /api/auth/forgot-password`, `PUT /api/auth/reset-password` |
| Leads | `src/services/leadService.ts` | `GET /lead/getAll`, `POST /lead/create`, `PUT /lead/update/:id`, `DELETE /lead/delete/:id`, `GET /lead/getleadByOwner/:ownerId`, `GET /lead/search?query=` |
| Lead sources | `src/services/leadService.ts` | `GET /lead/source/getAll`, `POST /lead/source/add`, `GET /lead/source/suggest?q=` |
| Users | `src/services/userService.ts` | `POST /sales-user/invite`, `GET /sales-user/getAll`, `DELETE /sales-user/deleteBy/:id`, `PUT /sales-user/:id/role`, `GET /sales-user/active/count` |
| Profile | `src/services/profileService.ts` | `GET /sales-user/detailsBy/:id`, `PATCH /sales-user/updateBy/:id`, `POST /sales-user/profile/pic/:id` |
| Dashboard | `src/services/dashboardService.ts` | `GET /analytics/admin/dashboard`, `GET /analytics/sales-user/dashboard/:id`, `GET /sales-user/active` |

> Local/IP profiles call the backend directly, so it must allow those frontend origins via CORS. The Netlify production profile uses a same-origin `/api` proxy, so browser CORS is not involved there.

---

## 🩺 Troubleshooting

| Problem | Likely cause / fix |
| --- | --- |
| `Network Error` / requests fail | Backend is unreachable or the base URL in `src/services/api.ts` is wrong. Confirm the API is running and accessible. |
| CORS error in the browser console | For local/IP profiles, backend must include the frontend origin (e.g. `http://localhost:5173`) in allowed origins. On Netlify, verify `/api/*` proxy is active. |
| Redirected to `/login` repeatedly | No valid `authToken` in `localStorage`, or the token expired (401 triggers auto-logout). Log in again. |
| `npm install` / Vite fails to start | Check your Node version — Vite 7 needs Node `20.19+` / `22.12+`. Update Node and reinstall. |
| Blank screen after build | Serve `dist/` with `npm run preview` or a static server; ensure the backend is reachable from where it is hosted. |
| Login succeeds but lands on the wrong page | The app redirects by role — `ADMIN` → `/admin/dashboard`, `SALES_USER` → `/sales/dashboard`. |

---

## 📄 License

This project is proprietary software for **Brain Inventory / InventoTrack**. All rights reserved. Add or update this section if your organization uses a specific license.
