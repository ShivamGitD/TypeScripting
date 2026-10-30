# 03 - Interfaces (Typing Objects)

In modern development, you rarely pass individual strings and numbers into functions. You pass entire Objects. To type an object, you create an **Interface**—a strict blueprint that defines exactly what properties the object must have.

## Defining and Using an Interface
*   Use the `interface` keyword followed by a Capitalized name.
*   Define the keys and their expected types.
*   You can use the `?` to make specific keys optional.

```typescript
// 1. Create the blueprint
interface UserProfile {
  username: string;
  age: number;
  avatarUrl?: string; // Optional property
}

// 2. Apply it to an object
const currentUser: UserProfile = {
  username: "Shivam",
  age: 24
  // avatarUrl is safely missing
};
```

## Interfaces in Functions
Interfaces are heavily used to type function parameters so you get perfect autocomplete in your editor when typing `user.`.

```typescript
const printUser = (user: UserProfile): void => {
  console.log(`${user.username} is ${user.age} years old.`);
};
```

## Why Interfaces?
If you try to pass an object to `printUser` that is missing the `username` property, or where `age` is a string instead of a number, TypeScript will instantly throw a red-line error preventing the bug.