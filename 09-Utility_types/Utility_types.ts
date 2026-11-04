interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  inStock: boolean;
  manufacturer: string;
}

type NewProduct = Omit<Product, "id" | "instock">;

type ProductPreviewCard = Pick<Product, "title" | "price" | "manufacturer">;

type UpdateProduct = Partial<Product>;
