# TypeScript Learning Project

Welcome to my TypeScript learning journey! This repository contains various TypeScript examples and exercises that I've been working on to learn and practice TypeScript concepts.

## Project Structure

This project includes examples of various TypeScript concepts including:
- Basic Types
- Functions
- Classes & Objects
- Interfaces & Type Aliases
- Generics
- Decorators
- Modules (Import/Export)
- Utility Types
- And more!

## Important Note on TypeScript Types

### Avoid Using Capitalized Types
- ❌ `Number`, `String`, `Boolean` - These are JavaScript object types, not TypeScript types
- ✅ Use lowercase types: `number`, `string`, `boolean` - These are the correct TypeScript primitive types

## File Recommendations

### Files to Keep:
1. Core concept files (e.g., `Generics.ts`, `Interfaces & Type Aliases.ts`)
2. Example implementations (e.g., `Class & object.ts`, `Functions.ts`)
3. Configuration files (`tsconfig.json`)
4. Entry points (`app.ts`)

### Files to Consider Removing:
1. Compiled JavaScript files (`.js`, `.js.map`) - These can be regenerated
2. Type declaration files (`.d.ts`, `.d.ts.map`) - These are auto-generated
3. Duplicate files (e.g., both `Key of.ts` and `Key of.js`)

### Recommended .gitignore
Create a `.gitignore` file with these contents:
```
# Compiled output
*.js
*.js.map
*.d.ts

# Node modules
node_modules/

# IDE specific files
.vscode/
.idea/

# Environment variables
.env
```

## Getting Started

1. Install dependencies:
   ```bash
   npm install typescript ts-node @types/node
   ```

2. Compile TypeScript files:
   ```bash
   tsc
   ```

3. Run a specific file:
   ```bash
   npx ts-node path/to/your/file.ts
   ```

## Notes
- Some files might contain intentional errors or experimental code as part of the learning process.
- The code is organized by concept for learning purposes and might not follow production best practices.
- Feel free to explore different files to see TypeScript features in action!