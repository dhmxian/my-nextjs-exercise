export interface Product {
  id: number;
  title: string;
  price: number;
}

export interface ApiResponse {
  status: string;
  message: string;
  products: Product[];
}