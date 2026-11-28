# React Day 1 – Introduction to React & Vite

## 1. What is React?

React is a JavaScript library used to build user interfaces using reusable components.

## 2. What is Vite?

Vite is a frontend build tool used to create and run React projects quickly.

## 3. Create React Project Using Vite

### Step 1: Create Project
```bash
npm create vite@latest
```

### Step 2: Enter Project Name
```bash
my-react-app
```

### Step 3: Select Framework
```text
React
```

### Step 4: Select Variant
```text
JavaScript
```

### Step 5: Go to Project Folder
```bash
cd my-react-app
```

### Step 6: Install Dependencies
```bash
npm install
```

### Step 7: Run Development Server
```bash
npm run dev
```

## 4. Important Vite Commands

- `npm create vite@latest` – Creates a new Vite project.
- `npm install` – Installs project dependencies.
- `npm run dev` – Starts development server.
- `npm run build` – Creates production build.
- `npm run preview` – Previews production build.
- `npm install package-name` – Installs a package.

## 5. React Project Structure

```text
my-react-app/
│
├── node_modules/
├── public/
├── src/
│   ├── assets/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
└── vite.config.js
```

## 6. What is RAFCE?

RAFCE stands for React Arrow Function Component with Export.

It is a VS Code snippet provided by the ES7+ React/Redux/React-Native snippets extension.

### Shortcut
```text
rafce
```

It generates a React arrow function component with a default export.

## 7. Key Learnings

- Introduction to React.
- Understanding Vite.
- Creating a React project.
- Installing dependencies.
- Running a React application.
- Understanding React project structure.
- Using the `rafce` shortcut to create components.