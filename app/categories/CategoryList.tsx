'use client'


const CategoryList = ({ categoriesResponse }: { categoriesResponse: string[] }) => {
  return (
    <div>
      {categoriesResponse.map((category) => (
        <div key={category}>
          <h2>{category}</h2>
        </div>
      ))}
    </div>
  );
};

export default CategoryList;