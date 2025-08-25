// routes/product/ProductView.jsx
export default function ProductView({ product }) {
  const { title, description, price, image } = product;

  return (
    <main className="p-4 space-y-4">
      <h1 className="text-2xl font-bold">{title}</h1>
      <p>{description}</p>
      <img src={image} alt={title} className="w-full max-w-md" />
      <p className="text-lg font-semibold">${price}</p>
      <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
        Add to Cart
      </button>
    </main>
  );
}
