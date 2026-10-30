# 05 - Type Aliases

If an `interface` is the blueprint for Objects, a `type` is the blueprint for everything else. A **Type Alias** lets you take a complex type (like a long Union of exact literal strings) and save it under a custom name so you can reuse it cleanly anywhere in your codebase.

## Creating a Type Alias
You use the `type` keyword, followed by a Capitalized name, an equals sign `=`, and then the types.

**Without Type Aliases (Messy):**
```typescript
const setSidebar = (theme: "dark" | "light" | "system") => { /*...*/ }
const setNavbar = (theme: "dark" | "light" | "system") => { /*...*/ }
```

**With Type Aliases (Clean):**
```typescript
// 1. Save the literal union to a reusable variable
type Theme = "dark" | "light" | "system";

// 2. Use it just like you would 'string' or 'number'
const setSidebar = (theme: Theme): void => { /*...*/ }
const setNavbar = (theme: Theme): void => { /*...*/ }
```

## Using Types Inside Interfaces
You will frequently mix `type` and `interface` together to build clean, readable data structures.

```typescript
type Role = "admin" | "editor" | "viewer";

interface User {
  username: string;
  role: Role; // Using our custom Type Alias here!
}
```