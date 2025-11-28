export default function Blog({ params }) {
  return (
    <div>
      <h1>Blog Slug: {JSON.stringify(params.slug)}</h1>
    </div>
  );
}
