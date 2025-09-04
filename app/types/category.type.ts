import { Product } from "./product.type";

export interface Categories {
  id: number;
  title: string;
  price: number;
}

export interface CategoriesResponse {
  categories: Categories[];
  status: string;
  message: string;
  products: Product[];
}
