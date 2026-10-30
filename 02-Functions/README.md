# 02 - Typing Functions

In JavaScript, functions take arguments and return data, but they don't restrict *what kind* of data. In TypeScript, you must label both the **Parameters** (inputs) and the **Return Type** (output).

## Typing Parameters and Returns
*   **Parameters:** Add `: type` right after the parameter name.
*   **Return Type:** Add `: type` after the parentheses `()` and before the arrow `=>`.

```typescript
// Takes two numbers, guarantees a number is returned
const addNumbers = (a: number, b: number): number => {
  return a + b;
};
```

## The `void` Return Type
If a function just performs an action (like logging to the console or updating a DOM element) and doesn't actually `return` any data, you use the special `void` type.

```typescript
const logMessage = (message: string): void => {
  console.log(message);
};
```

## Optional Parameters
If a parameter is not strictly required, add a question mark `?` immediately before the colon. TypeScript will treat its type as `YourType | undefined`.

```typescript
const calculateTotal = (price: number, discount?: number): number => {
  if (discount) {
    return price - discount;
  }
  return price;
};

calculateTotal(100); // ✅ Works perfectly without the discount
```