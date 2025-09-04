import Link from "next/link";
import { ApiResponse, Product } from "../types/product.type";



const fetchProducts = async (page: number) => {
  const limit = 20;
  const totalProducts = 150; 
  const response = await fetch(
    `https://fakestoreapi.in/api/products?limit=${limit}&page=${page}`
  );
  const data: ApiResponse = await response.json();
  return {
    products: data.products || [],
    total: totalProducts,
    page,
    limit,
  };
};

const ProductsPage = async ({
  searchParams,
}: {
  searchParams: { page?: string };
}) => {
  const params = await searchParams;
  const page = parseInt(params.page || "1", 10);
  const { products, total, limit } = await fetchProducts(page);

  const totalPages = Math.ceil(total / limit);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Product Page</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {products && products.length > 0 ? (
          products.map((product: Product) => (
            <Link
              href={`/products/${product.id}`}
              key={product.id}
              className="border p-4 rounded shadow hover:shadow-lg transition"
            >
              <h2 className="text-lg font-bold mb-2">{product.title}</h2>
              <p className="text-gray-700 mb-4">${product.price}</p>
            </Link>
          ))
        ) : (
          <p>No products available.</p>
        )}
      </div>

      <div className="mt-8 flex flex-col items-center space-y-4">
        <div className="flex items-center space-x-4">
          {page > 1 ? (
            <Link
              href={`/products?page=${page - 1}`}
              className="px-4 py-2 border rounded hover:bg-gray-100"
            >
              Previous
            </Link>
          ) : (
            <span className="px-4 py-2 border rounded opacity-50 cursor-not-allowed">
              Previous
            </span>
          )}

          <span className="text-gray-600">
            Page {page} of {totalPages}
          </span>

          {page < totalPages ? (
            <Link
              href={`/products?page=${page + 1}`}
              className="px-4 py-2 border rounded hover:bg-gray-100"
            >
              Next
            </Link>
          ) : (
            <span className="px-4 py-2 border rounded opacity-50 cursor-not-allowed">
              Next
            </span>
          )}
        </div>

        <div className="flex space-x-2">
          {Array.from({ length: totalPages }, (_, i) => {
            const pageNum = i + 1;
            return (
              <Link
                key={pageNum}
                href={`/products?page=${pageNum}`}
                className={`px-4 py-2 border rounded ${
                  pageNum === page
                    ? "bg-blue-500 text-white"
                    : "hover:bg-gray-100"
                }`}
              >
                {pageNum}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;