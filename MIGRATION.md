# Migration Plan: App A (CRA) → App B (Vite)

[ChatGPT chat](https://chatgpt.com/share/67b84d6b-0614-800d-98bf-db61103d4f7b)

## 📌 Project Overview
**Objective:** Migrate the existing React project from Create React App (CRA) to Vite by gradually moving components from App A to App B while updating dependencies and optimizing performance.

## 🏗️ Component Hierarchy
```
App
├── Layout
│   ├── Navbar
│   ├── Sidebar
│   ├── Footer
├── Pages
│   ├── Dashboard
│   ├── Settings
│   ├── Profile
│   ├── Reports
├── Components
│   ├── Button
│   ├── Modal
│   ├── Table
│   ├── Form
```

## 🔄 Component Dependencies & Data Flow
- **Dashboard** → Uses `Table` → Fetches data from API
- **Settings** → Uses `Form` → Form uses validation hooks
- **Navbar** → Reads user state → Connected to authentication

## 📡 API Calls & State Management
### **API Endpoints Used:**
| Component   | API Endpoint          | Method |
|------------|----------------------|--------|
| Dashboard  | `/api/dashboard`      | GET    |
| Reports    | `/api/reports`        | GET    |
| Profile    | `/api/user/profile`   | PUT    |

### **State Management Plan:**
- **Global State:** Context API / Zustand
- **Local Component State:** `useState`, `useReducer`
- **Asynchronous Data:** React Query / Fetch API

## 🚀 Migration Phases
### **Phase 1: Set Up New Vite Project**
✅ Create a fresh Vite project and install dependencies.
```sh
npm create vite@latest app-b --template react
cd app-b
npm install
```
✅ Install DevExtreme and necessary libraries.
```sh
npm install devextreme@latest devextreme-react@latest
```
✅ Configure `vite.config.js` for compatibility.

### **Phase 2: Migrate UI Components**
✅ Move and refactor independent components:
- [ ] `Button`
- [ ] `Modal`
- [ ] `Table`

✅ Ensure styles and assets are correctly imported.

### **Phase 3: Migrate Pages & Layout**
✅ Move `Navbar`, `Sidebar`, `Footer`
✅ Implement routing using React Router
✅ Test navigation and layout consistency

### **Phase 4: Migrate Data & API Calls**
✅ Implement API calls using React Query or Fetch
✅ Test data fetching and state management

### **Phase 5: Final Testing & Optimization**
✅ Test the app in production mode:
```sh
npm run build && npm run preview
```
✅ Verify performance improvements and fix bugs
✅ Deploy and replace App A with App B

## 📌 Notes & Considerations
- Ensure all environment variables (`.env`) use `VITE_*` instead of `REACT_APP_*`.
- Optimize assets and remove unused dependencies.
- Verify that DevExtreme components function correctly with Vite.

### Update Environment Variables

Vite uses `VITE_` prefix for environment variables. Update `.env` files accordingly:

```
VITE_API_URL=https://api.example.com
```

In your code, access it via:

```ts
const apiUrl = import.meta.env.VITE_API_URL;
```

### Adjust TypeScript and ESLint Configurations

Ensure `tsconfig.json` includes:

```json
{
  "compilerOptions": {
    "module": "ESNext",
    "moduleResolution": "Node",
    "types": ["vite/client"]
  }
}
```

### Modify `index.html`

Move from `public/index.html` to the root project directory. Replace the CRA root div:

```html
<div id="root"></div>
```

Ensure `index.tsx` correctly mounts the app:

```tsx
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

## ⚖️ Notable Differences Between CRA and Vite

| Feature | CRA | Vite |
|---------|-----|------|
| **Bundler / Build Tool** | Webpack | esbuild + Rollup |
| **Development Server** | Slower rebuilds due to bundling | Instant server start and hot module replacement |
| **Configuration** | Complex, Webpack-based, requires ejecting for custom config | Lightweight, configurable via `vite.config.ts` without ejecting |
| **Static Assets** | Public folder, `import.meta.env.PUBLIC_URL` | Direct imports, no `PUBLIC_URL` |
| **File Serving** | Serves files from memory | Serves files directly from disk |
| **Plugin Ecosystem** | Limited to CRA plugins | Rich plugin ecosystem with Rollup plugins |
| **Environment Variables** | Uses `.env`, `REACT_APP_` prefix | Uses `.env`, `VITE_` prefix |
| **Absolute Imports** | `jsconfig.json` or `tsconfig.json` | `vite.config.ts` `resolve.alias` |
| **CSS & SCSS** | Uses built-in Webpack loaders | Uses PostCSS, fast HMR |

## 🎯 Conclusion
This document serves as a structured **migration guide** to ensure a smooth transition from **CRA to Vite**. By following this approach, we aim for a **cleaner, faster, and more maintainable** codebase.