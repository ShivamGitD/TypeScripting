# 04 - Union and Literal Types

Sometimes, a variable shouldn't be restricted to just one type, or it needs to be restricted to a very specific set of exact words.

## 1. Union Types (`|`)
The Union operator (`|`) acts like a logical "OR". It allows a variable to be one of multiple specified types.

```typescript
// ID can be a string ("ABC-123") OR a number (405)
let userId: string | number;

userId = 101;       // ✅ Valid
userId = "X-99";    // ✅ Valid
userId = true;      // ❌ ERROR: Type 'boolean' is not assignable.
```

## 2. Literal Types
Sometimes knowing a variable is a `string` isn't strict enough. If a component theme can only be "dark" or "light", you don't want someone typing "neon" or "blue". 

You can use **Literal Types** to restrict a variable to exact, specific strings.

```typescript
const updateTheme = (theme: "dark" | "light" | "system"): void => {
  console.log(`Setting theme to ${theme}`);
};

updateTheme("dark"); // ✅ Valid
updateTheme("blue"); // ❌ ERROR: Argument of type '"blue"' is not assignable.
```