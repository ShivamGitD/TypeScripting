# 07 - Typing Promises

Because of the golden rule of modern JavaScript—**every async function automatically returns a Promise**—you cannot simply tell TypeScript that an async function returns a `string` or an `object`. 

You have to tell TypeScript that it returns a Promise, and then specify *what is inside* that Promise using angle brackets `< >`.

## The Syntax: `Promise<T>`
You wrap your expected return type inside `Promise< >`.

```typescript
// Returns a Promise containing a string
const getGreeting = async (): Promise<string> => {
  return "Hello, world!";
}

// Returns a Promise but doesn't return actual data
const saveData = async (): Promise<void> => {
  await fetch('/api/save');
}
```

## Typing API Responses (Fetching Data)
When you fetch data from an API and use `response.json()`, TypeScript has no idea what your database looks like, so it defaults to the dangerous `any` type. You must explicitly cast the JSON to your custom interface.

```typescript
interface UserProfile {
  id: number;
  username: string;
}

const fetchUser = async (id: number): Promise<UserProfile> => {
  const response = await fetch(`/api/users/${id}`);
  
  // Cast the unknown JSON to your strict interface
  const data: UserProfile = await response.json(); 
  
  return data;
}
```