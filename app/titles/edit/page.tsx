"use client";
import { useEffect, useState } from "react";

type Product = {
  id: number;
  title: string;
  price: number;
  category: string;
  description?: string;
  image?: string;
};

export default function TitlesPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Product | null>(null);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .finally(() => setLoading(false));
  }, []);

  async function createProduct(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);

    const newItem = {
      title: String(fd.get("title")),
      price: Number(fd.get("price")),
      category: String(fd.get("category")),
      description: String(fd.get("description") ?? ""),
      image: String(fd.get("image") ?? "https://i.pravatar.cc"),
    };

    const res = await fetch("https://fakestoreapi.com/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newItem),
    });

    const created = await res.json();
    setProducts((prev) => [
      ...prev,
      { ...newItem, id: created.id || Date.now() },
    ]);
    form.reset();
  }

  function startEdit(p: Product) {
    setEditing(p);
  }

  async function updateProduct(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!editing) return;
    const form = e.currentTarget;
    const fd = new FormData(form);

    const updatedItem = {
      ...editing,
      title: String(fd.get("title")),
      price: Number(fd.get("price")),
      category: String(fd.get("category")),
      description: String(fd.get("description") ?? ""),
      image: String(fd.get("image") ?? editing.image),
    };

    const res = await fetch(
      `https://fakestoreapi.com/products/${editing.id}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedItem),
      }
    );

    await res.json();
    setProducts((prev) =>
      prev.map((p) => (p.id === editing.id ? updatedItem : p))
    );
    setEditing(null);
  }

  async function deleteProduct(id: number) {
    await fetch(`https://fakestoreapi.com/products/${id}`, {
      method: "DELETE",
    });
    setProducts((prev) => prev.filter((p) => p.id !== id));
  }

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Add Title</h1>

      {!editing && (
        <form onSubmit={createProduct} className="space-y-3 max-w-xl">
          <input
            name="title"
            placeholder="Product Title"
            className="px-4 py-2 border border-gray-300 w-full rounded"
            required
          />
          <input
            name="price"
            type="number"
            placeholder="Price"
            className="px-4 py-2 border border-gray-300 w-full rounded"
            required
          />
          <input
            name="category"
            placeholder="Category"
            className="px-4 py-2 border border-gray-300 w-full rounded"
            required
          />
          <input
            name="description"
            placeholder="Description"
            className="px-4 py-2 border border-gray-300 w-full rounded"
          />
          <input
            name="image"
            placeholder="Image URL"
            className="px-4 py-2 border border-gray-300 w-full rounded"
          />
          <button
            type="submit"
            className="bg-pink-500 text-white px-4 py-2 rounded"
          >
            Create
          </button>
        </form>
      )}

      {editing && (
        <form onSubmit={updateProduct} className="space-y-3 max-w-xl">
          <input
            name="title"
            defaultValue={editing.title}
            className="px-4 py-2 border border-gray-300 w-full rounded"
            required
          />
          <input
            name="price"
            type="number"
            defaultValue={editing.price}
            className="px-4 py-2 border border-gray-300 w-full rounded"
            required
          />
          <input
            name="category"
            defaultValue={editing.category}
            className="px-4 py-2 border border-gray-300 w-full rounded"
            required
          />
          <input
            name="description"
            defaultValue={editing.description}
            className="px-4 py-2 border border-gray-300 w-full rounded"
          />
          <input
            name="image"
            defaultValue={editing.image}
            className="px-4 py-2 border border-gray-300 w-full rounded"
          />
          <div className="space-x-2">
            <button
              type="submit"
              className="bg-blue-500 text-white px-4 py-2 rounded"
            >
              Save
            </button>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="bg-gray-500 text-white px-4 py-2 rounded"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <section>
        <h2 className="text-xl font-semibold mb-2">Title List Name</h2>

        {loading && <p>Loading…</p>}

        <ul className="space-y-2">
          {products.map((p) => (
            <li
              key={p.id}
              className="border p-3 rounded flex justify-between items-center"
            >
              <div>
                <strong>{p.title}</strong> — {p.category} (${p.price})
              </div>
              <div className="space-x-2">
                <button
                  onClick={() => startEdit(p)}
                  className="bg-blue-500 text-white px-2 py-1 rounded"
                >
                  Edit
                </button>
                <button
                  onClick={() => deleteProduct(p.id)}
                  className="bg-red-500 text-white px-2 py-1 rounded"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <p className="text-xs text-gray-500">
      </p>
    </div>
  );
}
