export default function Product({ params }) {
  return (
    <div>
      <h1>Product Page</h1>
      <h2>All about dynamic routes</h2>
      <p>Product ID: {params.id}</p>
    </div>
  );
}