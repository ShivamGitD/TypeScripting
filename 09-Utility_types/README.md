# 09 - Utility Types (UI Time-Savers)

When building single-page applications, you often fetch large data objects from your backend, but a specific UI component might only need two or three of those fields. 

Instead of writing dozens of slightly different interfaces, TypeScript provides **Utility Types**—built-in Generics that transform your existing interfaces on the fly.

## The Master Interface
Assume we have a large interface representing a database row:
```typescript
interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
}
```

## 1. `Omit<Type, Keys>`
Creates a new type by taking an interface and **removing** specific properties. Excellent for form payloads where the database generates the `id`.

```typescript
// Removes 'id' from Product
type CreateProductPayload = Omit<Product, "id">; 
// Result: { title: string; price: number; description: string; }
```

## 2. `Pick<Type, Keys>`
The exact opposite of `Omit`. It creates a new type by **keeping only** the specified properties. Perfect for small UI cards.

```typescript
// Keeps only 'title' and 'price'
type ProductCard = Pick<Product, "title" | "price">; 
// Result: { title: string; price: number; }
```

## 3. `Partial<Type>`
Makes **every single property** inside an interface optional (adds a `?`). Perfect for "Update" endpoints where a user might only change one field at a time.

```typescript
// All fields become optional
type UpdateProductPayload = Partial<Product>; 
```