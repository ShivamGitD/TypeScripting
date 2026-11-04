# 10 - Record Utility Type (Dictionaries & Maps)

The `Record<Keys, Type>` utility type is one of the most powerful and frequently used tools in modern frontend frameworks (especially in Svelte and React). 

It is used to construct an object type whose property **keys** are defined by the first argument, and whose property **values** are defined by the second argument. At its core, `Record` is the cleanest and strictest way to define a **Dictionary**, **Hash Map**, or **Lookup Table** in TypeScript.

## The Core Syntax

```typescript
type MyDictionary = Record<KeyType, ValueType>;
```
*   **`KeyType`**: What type of data are the keys? (Usually `string`, `number`, or a specific Union of exact strings).
*   **`ValueType`**: What type of data is stored inside those keys? (Can be primitives, arrays, or complex interfaces).

---

## 1. Basic Dictionaries (Dynamic Keys)

Sometimes you need an object where you don't know the exact names of the keys in advance, but you know they will be strings, and you know exactly what the values should be.

**Example: A basic score tracker**
```typescript
// Any string can be a key, but the value MUST be a number
type UserScores = Record<string, number>;

const scores: UserScores = {
  shivam: 95,
  alex: 88,
  jordan: 92,
  // errorTrigger: "ninety" // ❌ ERROR: Type 'string' is not assignable to type 'number'.
};
```

---

## 2. The Superpower: Exhaustive Mapping

The true power of `Record` unlocks when you use **Union Types** for the `Keys`. 

If you pass a strict Union of literal strings to a `Record`, TypeScript will **force** you to define a value for *every single key* in that Union. If you miss even one, your code will not compile. This is called "Exhaustive Checking" and it prevents massive UI bugs where you forget to render a specific state.

**Example: Mapping UI Themes**
```typescript
// 1. Define your exact allowed keys
type AppTheme = "light" | "dark" | "system";

// 2. Map them to a specific output (strings representing CSS hex codes)
const themeColors: Record<AppTheme, string> = {
  light: "#ffffff",
  dark: "#000000",
  system: "transparent"
};

/* 
  If you delete the `system` line above, TypeScript instantly throws:
  ❌ Property 'system' is missing in type '{ light: string; dark: string; }' 
  but required in type 'Record<AppTheme, string>'.
*/
```

---

## 3. Mapping to Complex Objects

You are not limited to mapping primitive values like strings or numbers. You will frequently map strict keys to complex `interface` objects, especially when configuring routing, navigation, or state machines.

```typescript
interface PageConfig {
  title: string;
  requiresAuth: boolean;
  layout: "standard" | "fullscreen";
}

type AppRoutes = "home" | "dashboard" | "settings";

// Every route MUST have a configuration matching the PageConfig interface
const siteMap: Record<AppRoutes, PageConfig> = {
  home: { title: "Homepage", requiresAuth: false, layout: "standard" },
  dashboard: { title: "Dashboard", requiresAuth: true, layout: "standard" },
  settings: { title: "Settings", requiresAuth: true, layout: "fullscreen" }
};
```

---

## 4. Record vs. Index Signatures

You might see older TypeScript codebases use an "Index Signature" to do the same thing. `Record` is generally preferred because it is shorter, cleaner, and supports Union types perfectly.

**Index Signature (Legacy/Verbose):**
```typescript
interface UserScores {
  [username: string]: number;
}
```

**Record (Modern/Clean):**
```typescript
type UserScores = Record<string, number>;
```

---

## 5. Combining Record with Partial

Sometimes you want a strict lookup table using Union keys, but you don't necessarily have all the data at once, or you only want to override a few specific keys. By wrapping `Record` in the `Partial` utility type, you make all the keys optional while keeping the strict type mapping intact.

```typescript
type Status = "pending" | "success" | "error";

// Without Partial, you must define all three. 
// With Partial, you can define just one, or none at all!
const statusMessages: Partial<Record<Status, string>> = {
  error: "Something went wrong! Please try again."
  // Valid! pending and success are optional here.
};
```

---

## Practice Task

**Your Job:**
1. Create a Type Alias named `UserRole` that is a Union of exactly three strings: `"admin"`, `"editor"`, and `"viewer"`.
2. Create an Interface named `RolePermissions` that has two boolean properties: `canWrite` and `canDelete`.
3. Use the `Record` utility type to create a strict configuration object named `roleConfig`.
4. Map every single `UserRole` to its exact `RolePermissions`:
    * The `admin` can write and delete.
    * The `editor` can write but cannot delete.
    * The `viewer` cannot write and cannot delete.

*(Try writing the solution in your code editor to see how TypeScript's autocomplete forces you to define all three roles!)*