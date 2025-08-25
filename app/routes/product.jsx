import ProductView from "./product/productView";

export async function loader({ params }) {
  const res = await fetch(`https://fakestoreapi.com/products/${params.pid}`);
  const product = await res.json();
  return product;
}

export function HydrateFallback() {
  return <div>Loading...</div>;
}

export default function Product({ loaderData }) {
  return <ProductView product={loaderData} />;
}
