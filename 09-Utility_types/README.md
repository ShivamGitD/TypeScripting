# 09 - Utility Types (The UI Time-Savers)

When building modern web applications, you constantly pass data between your database, your API, and your frontend UI components. A database row for a `User` might have 15 different properties, but a small "User Profile Card" component might only need 3 of them. 

Instead of manually writing dozens of slightly different interfaces for every component (which leads to duplicated code and maintenance nightmares), TypeScript provides **Utility Types**. 

Utility Types are built-in Generics that take an existing interface and transform it on the fly. 

---

## The Master Interface
For the following examples, assume we fetch this massive, strict data object directly from our backend database.

```typescript
interface DatabaseUser {
  id: string;
  username: string;
  email: string;
  avatarUrl: string;
  role: "admin" | "editor" | "viewer";
  lastLogin: Date;
  isBanned: boolean;
}
```

---

## 1. `Omit<Type, Keys>` (Removing Data)

`Omit` constructs a new type by taking an interface and **deleting** specific properties. 

**Primary Use Case:** Form submissions. When a user fills out a "Create Account" form, they provide a username and email. They *do not* provide an `id` or a `lastLogin` date, because the database generates those automatically. 

```typescript
// 1. Removing a single property
type CreateUserPayload = Omit<DatabaseUser, "id">;
/* Result: 
  { username; email; avatarUrl; role; lastLogin; isBanned; } 
*/

// 2. Removing multiple properties using a Union ("|")
type SafeUserPayload = Omit<DatabaseUser, "id" | "lastLogin" | "isBanned">;
/* Result: 
  { username; email; avatarUrl; role; } 
*/
```

---

## 2. `Pick<Type, Keys>` (Isolating Data)

`Pick` is the exact opposite of `Omit`. It constructs a new type by **keeping only** the properties you explicitly ask for, discarding everything else.

**Primary Use Case:** Small UI components. If you are building a navigation bar that just shows the user's avatar and username, you should strictly type that component to *only* accept those two fields so it doesn't accidentally get access to sensitive data like `email` or `role`.

```typescript
// 1. Picking a single property
type UserRoleOnly = Pick<DatabaseUser, "role">;
/* Result: 
  { role: "admin" | "editor" | "viewer"; } 
*/

// 2. Picking multiple properties
type NavbarUser = Pick<DatabaseUser, "username" | "avatarUrl">;
/* Result: 
  { username: string; avatarUrl: string; } 
*/
```

---

## 3. `Partial<Type>` (Making Everything Optional)

`Partial` constructs a new type where **every single property** inside the interface is made optional (it adds a `?` to every key).

**Primary Use Case:** "Update" or "Edit" API requests (PATCH requests). If a user goes into their settings and only changes their `avatarUrl`, you don't want to force the frontend to send the entire user object back to the server. You only want to send what changed.

```typescript
type UpdateUserPayload = Partial<DatabaseUser>;

/* Result: 
  { 
    id?: string;
    username?: string;
    email?: string;
    avatarUrl?: string;
    role?: "admin" | "editor" | "viewer";
    lastLogin?: Date;
    isBanned?: boolean;
  } 
*/

// Now this is perfectly valid!
const updateRequest: UpdateUserPayload = {
  avatarUrl: "https://new-image.com/me.png"
};
```

---

## 4. `Required<Type>` (The Opposite of Partial)

While less common than the big three above, `Required` does the exact opposite of `Partial`. It takes an interface that has optional properties (with `?`) and forces all of them to be strictly required.

```typescript
interface Settings {
  theme?: string;
  notifications?: boolean;
}

type StrictSettings = Required<Settings>;
/* Result: 
  { theme: string; notifications: boolean; } 
*/
```

---

## Chaining Utility Types (Advanced)

Because Utility Types just return new Types, you can chain them together! For example, you might want to make an update payload where everything is optional, *except* the `id` which must always be provided so the database knows who to update.

```typescript
// 1. Pick the ID so it remains required
// 2. Make the rest of the user object optional using Partial and Omit
// 3. Combine them using an Intersection (&)

type PerfectUpdatePayload = Pick<DatabaseUser, "id"> & Partial<Omit<DatabaseUser, "id">>;

const myUpdate: PerfectUpdatePayload = {
  id: "user-123", // REQUIRED
  username: "NewName" // OPTIONAL
};
```

---

## Practice Task

Here is your master database interface:
```typescript
interface Product {
  id: string;
  title: string;
  price: number;
  description: string;
  inStock: boolean;
  manufacturer: string;
}
```

**Your Job:**
1. Use `Omit` to create a `NewProduct` type that removes the `id` and `inStock` properties (since new products aren't stocked yet and the DB generates the ID).
2. Use `Pick` to create a `ProductPreviewCard` type that only contains the `title`, `price`, and `manufacturer`.
3. Use `Partial` to create an `UpdateProduct` type for when a manager wants to edit a product's details.

Write these out in your code editor to see how TypeScript's autocomplete reacts to the newly generated types!