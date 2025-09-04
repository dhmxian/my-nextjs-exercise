import BackButton from "@/components/ui/BackButton";
import Image from "next/image";

async function fetchProduct(id: number) {
  const response = await fetch(`https://fakestoreapi.in/api/products/${id}`);
  const data = await response.json();
  return data.status === "SUCCESS" ? data.product : null;
}

type Product = {
  id: number;
  title: string;
  price: number;
  description?: string;
  image?: string;
};

function ProductDetailContent({ product, id }: { product: Product | null; id: string }) {
  if (!product) {
    return <div>Product not found</div>;
  }

  return (
    <div className="p-6 space-y-4">
      <BackButton />

      <h1 className="text-2xl font-bold">Product {id}</h1>
      <h2 className="font-bold text-xl">{product.title}</h2>
      <p>
        <strong>Price:</strong> ${product.price}
      </p>
      {product.image && (
        <Image
          src={product.image}
          alt={product.title || "Product image"}
          width={200}
          height={200}
          className="my-4"
        />
      )}
      {product.description && (
        <p>
          <strong>Description:</strong> {product.description}
        </p>
      )}
    </div>
  );
}

export default async function ProductPageDetail({
  params,
}: {
  params: { id: string };
}) {
  const product = await fetchProduct(parseInt(params.id, 10));
  return <ProductDetailContent product={product} id={params.id} />;
}
