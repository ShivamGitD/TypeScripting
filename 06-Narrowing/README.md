# 06 - Narrowing (Type Guards)

When you use a Union type (e.g., `string | number`), TypeScript acts as a strict bodyguard. It will block you from using methods specific to one type because it cannot guarantee what the value currently is.

To bypass the bodyguard, you use **Narrowing**. You write standard JavaScript `if` statements to prove to TypeScript exactly what the variable is at that exact moment.

## The Problem
```typescript
const printId = (id: string | number): void => {
  // ERROR: Property 'toUpperCase' does not exist on type 'number'.
  console.log(id.toUpperCase()); 
};
```

## The Solution (`typeof`)
By using a simple `typeof` check, TypeScript's compiler is smart enough to understand that inside the `if` block, the variable is 100% a string.

```typescript
const printId = (id: string | number): void => {
  
  if (typeof id === "string") {
    // TypeScript now allows string methods!
    console.log(id.toUpperCase());
    
  } else {
    // TypeScript deduces that if it's not a string, it MUST be a number here.
    console.log(id + 10);
  }
  
};
```
*Note: For primitive values, you use `typeof variable === "string"`. If you need to narrow an array, you use `Array.isArray(variable)`.*