import Link from "next/link";

export default function Products({ products }) {
  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Products List</h1>
      <ul style={styles.list}>
        {products.map((product) => (
          <li key={product.id} style={styles.listItem}>
            <Link href={`/products/${product.id}`} style={styles.link}>
              {product.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}


export async function getStaticProps() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  const products = await res.json();

  return { props: { products } };
}

const styles = {
  container: {
    padding: "40px",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    backgroundColor: "#f9f9f9",
    minHeight: "100vh",
  },
  heading: {
    textAlign: "center",
    marginBottom: "30px",
    color: "#333",
  },
  list: {
    listStyleType: "none",
    padding: 0,
    maxWidth: "600px",
    margin: "0 auto",
  },
  listItem: {
    backgroundColor: "#fff",
    marginBottom: "15px",
    padding: "15px 20px",
    borderRadius: "8px",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
    transition: "transform 0.2s",
  },
  link: {
    textDecoration: "none",
    color: "#0070f3",
    fontWeight: "bold",
    display: "block",
  },
};
