import Link from "next/link";

export default function ProductDetail({ product }) {
  if (!product) return <p>Loading...</p>;

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>{product.title}</h1>
      <p style={styles.body}>{product.body}</p>
      <Link href="/products" style={styles.backLink}>
        ← Back to Products
     </Link>

    </div>
  );
}

export async function getStaticPaths() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  const products = await res.json();

  const paths = products.map((product) => ({
    params: { id: product.id.toString() },
  }));

  return {
    paths,
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${params.id}`
  );
  const product = await res.json();

  return { props: { product } };
}

const styles = {
  container: {
    padding: "40px",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    backgroundColor: "#f9f9f9",
    minHeight: "100vh",
    maxWidth: "700px",
    margin: "0 auto",
  },
  title: {
    fontSize: "28px",
    marginBottom: "20px",
    color: "#333",
  },
  body: {
    fontSize: "18px",
    lineHeight: "1.6",
    color: "#555",
  },
  backLink: {
    display: "inline-block",
    marginTop: "30px",
    textDecoration: "none",
    color: "#0070f3",
    fontWeight: "bold",
  },
};
