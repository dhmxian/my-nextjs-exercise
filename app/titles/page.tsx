const TitlePage = async () => {
  try {
    const response = await fetch('https://fakestoreapi.com/products', {
      cache: 'no-store',
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const products: { title: string }[] = await response.json();

    const titles = products.map((product) => product.title);

    return (
      <div>
        <h1>Product Titles</h1>
        <ul>
          {titles.map((title: string, index: number) => (
            <li key={index}>{title}</li>
          ))}
        </ul>
      </div>
    );
  } catch (error) {
    console.error('Error fetching titles:', error);
    return <div>Error loading titles. Please try again later.</div>;
  }
};

export default TitlePage;
