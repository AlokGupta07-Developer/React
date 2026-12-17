# React Day 1.1 – Import & Export

## Topics Covered

### 1. Named Export
- Used to export multiple variables, functions, or components from a file.
- Uses curly braces `{}` while importing.
- Import names must match the exported names.

### 2. Named Import
- Imports specific named exports from another file.

### 3. Default Export
- Used to export a single default value or component from a file.
- Only one default export is allowed per file.
- Curly braces `{}` are not required while importing.
- Import name can be different from the original name.

### 4. Default Import
- Imports the default export from another file.
- Can import React components and use them inside JSX.

### 5. Using Components
- Components can be imported from different files.
- Use `<ComponentName />` to render a component.
- React component names should start with a capital letter.

## Key Points

- Named Export → `export`
- Named Import → `import { name }`
- Default Export → `export default`
- Default Import → `import Component`
- Multiple named exports are allowed.
- Only one default export per module is allowed.