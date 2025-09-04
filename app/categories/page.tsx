import CategoryList from "./CategoryList";

const fetchCategories = async () => {
  const response = await fetch("https://fakestoreapi.com/products/categories");
  const categoriesResponse: string[] = await response.json();
  return categoriesResponse;
}

const CategoriesPage = async () => {
  const categoriesResponse = await fetchCategories();
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Categories Page</h1>
      <CategoryList categoriesResponse={categoriesResponse} />
    </div>
  );
};

export default CategoriesPage;