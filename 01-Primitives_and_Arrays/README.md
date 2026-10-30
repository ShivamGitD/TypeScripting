# 01 - Primitive Types and Arrays

TypeScript's primary job is to enforce strict labels on your data so a variable meant for text cannot accidentally turn into a number.

## 1. The Core Primitives
The three most common primitive types are `string`, `number`, and `boolean`. You apply them using a colon (`:`) immediately after the variable name.

```typescript
let firstName: string = "Shivam";
let age: number = 24;
let isDeveloper: boolean = true;
```

## 2. Type Inference (Letting TypeScript do the work)
You do not need to explicitly label every single variable. If you assign a value immediately upon creation, TypeScript is smart enough to infer the type automatically.

```typescript
// You write this:
let currentScore = 100; 

// TypeScript secretly sees this:
// let currentScore: number = 100;

currentScore = "Winner"; // ❌ ERROR: Type 'string' is not assignable to type 'number'.
```
*Rule of Thumb:* Let TypeScript infer the type whenever possible. Only use explicit labels when declaring a variable without assigning its value right away.

## 3. Typing Arrays
To type an array, take the primitive type and add square brackets `[]` to the end. This guarantees the array only ever holds that specific type of data.

```typescript
let techStack: string[] = ["JavaScript", "React", "Svelte"];
let fibonacci: number[] = [0, 1, 1, 2, 3];

techStack.push(99); // ❌ ERROR: Argument of type 'number' is not assignable to parameter of type 'string'.
```