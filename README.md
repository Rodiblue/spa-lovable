# Build Status:
![Run Build Status](https://dev.azure.com/mynrdev/mynr/_apis/build/status%2Fmynr-spa-vite-run?repoName=mynr-spa-vite&branchName=run)


# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Prerequisites

Before setting up the project, ensure your system has the following installed:

### 1. Install Node.js and npm
Vite requires Node.js to be installed on your system. It is recommended to use **Node.js LTS (Long Term Support)** version.

#### Installing Node.js
- Download and install Node.js from the official website: [Node.js](https://nodejs.org/)
- Verify installation:
  ```sh
  node -v
  npm -v
  ```

### 2. Using nvm (Node Version Manager) [Optional but Recommended]
If you need to manage multiple Node.js versions, install `nvm-windows`:

#### Installing nvm-windows:
- Download the latest release from [nvm-windows](https://github.com/coreybutler/nvm-windows/releases)
- Install and restart your terminal
- Verify installation:
  ```sh
  nvm -v
  ```

#### Using nvm:
- Install Node.js LTS:
  ```sh
  nvm install lts
  ```
- Use the installed version:
  ```sh
  nvm use lts
  ```
- Check the active version:
  ```sh
  node -v
  ```

## Project Setup

### 1. Clone the Repository
```sh
git clone <repository-url>
cd <project-folder>
```

### 2. Install Dependencies
```sh
npm install
```

### 3. Start the Development Server
```sh
npm run dev
```
This will start the Vite development server. The console will display a local URL where the project can be accessed.

### 4. Build for Production
```sh
npm run build
```
This will generate an optimized build inside the `dist` folder.

### 5. Preview Production Build
```sh
npm run preview
```
This will serve the built project to test before deployment.

## Additional Commands

### Formatting and Linting
```sh
npm run lint  # Run ESLint
npm run format  # Format code using Prettier
```

### Installing Additional Packages
```sh
npm install <package-name>
```

### Running Tests (if applicable)
```sh
npm run test
```

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default tseslint.config({
  extends: [
    // Remove ...tseslint.configs.recommended and replace with this
    ...tseslint.configs.recommendedTypeChecked,
    // Alternatively, use this for stricter rules
    ...tseslint.configs.strictTypeChecked,
    // Optionally, add this for stylistic rules
    ...tseslint.configs.stylisticTypeChecked,
  ],
  languageOptions: {
    // other options...
    parserOptions: {
      project: ['./tsconfig.node.json', './tsconfig.app.json'],
      tsconfigRootDir: import.meta.dirname,
    },
  },
})
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default tseslint.config({
  plugins: {
    // Add the react-x and react-dom plugins
    'react-x': reactX,
    'react-dom': reactDom,
  },
  rules: {
    // other rules...
    // Enable its recommended typescript rules
    ...reactX.configs['recommended-typescript'].rules,
    ...reactDom.configs.recommended.rules,
  },
})
```
