interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  inStock: boolean;
}

type NewProduct = Omit<Product, "id">;

type ProductCard = Pick<Product, "title" | "price">;

type UpdateProduct = Partial<Product>;
