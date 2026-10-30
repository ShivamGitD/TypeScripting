# 08 - Generics (Type Variables)

If a normal function lets you pass *data* as a variable, a Generic lets you pass a *type* as a variable. It allows you to write highly reusable interfaces and functions that can adapt to different data structures.

In documentation, you will usually see Generics represented by a single capital letter, typically `<T>` (for Type).

## The Concept
Imagine an API that always returns a `status` code, but the `data` inside changes depending on what endpoint you hit. Instead of writing 50 different interfaces, you write one Generic interface.

```typescript
// <T> acts as a placeholder variable for whatever type we pass in later
interface ApiResponse<T> {
  status: number;
  data: T;
}
```

## Using the Generic
When you actually use the interface, you pass the specific type you want into the `< >` brackets, just like passing an argument to a function.

```typescript
interface User { name: string }

// We pass 'User' into the <T> slot
const userFetch: ApiResponse<User> = {
  status: 200,
  data: { name: "Shivam" }
};

// We pass 'string' into the <T> slot
const messageFetch: ApiResponse<string> = {
  status: 200,
  data: "Saved successfully!"
};
```
*Note: You have already used Generics! `Promise<string>` and `Array<string>` are both built-in Generics.*