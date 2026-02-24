import { useEffect, useState } from "react";
import Header from "./Header";
import Footer from "./Footer";

function Admin() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch products
  const fetchProducts = async () => {
    try {
      setLoading(true);

      const response = await fetch("https://dummyjson.com/products");
      const data = await response.json();

      setProducts(data.products);
      localStorage.setItem("products", JSON.stringify(data.products));

    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // 🗑 Delete product
  const deleteProduct = (id) => {
    const updatedProducts = products.filter(
      (product) => product.id !== id
    );

    setProducts(updatedProducts);

    // Update localStorage
    localStorage.setItem("products", JSON.stringify(updatedProducts));
  };

  // Clear storage
  const clearStorage = () => {
    localStorage.removeItem("products");
    setProducts([]);
    alert("localStorage cleared 🧹");
  };

  return (
    <>
    <div style={{ padding: "20px" }}>
      <h2>Admin Page</h2>

      <div style={{ marginBottom: "20px" }}>
        <button onClick={fetchProducts} style={buttonStyle}>
          🔄 Refresh Products
        </button>

        <button
          onClick={clearStorage}
          style={{ ...buttonStyle, backgroundColor: "#ff4d4d" }}
        >
          🗑 Clear localStorage
        </button>
      </div>

      {loading ? (
        <p>Loading products... ⏳</p>
      ) : products.length > 0 ? (
        <div style={gridStyle}>
          {products.map((product) => (
            <div key={product.id} style={cardStyle}>
              <img
                src={product.thumbnail}
                alt={product.title}
                style={imageStyle}
              />

              <h4>{product.title}</h4>
              <p><b>Price:</b> ${product.price}</p>
              <p><b>Category:</b> {product.category}</p>

              {/* ✅ Delete Button */}
              <button
                onClick={() => deleteProduct(product.id)}
                style={deleteButtonStyle}
              >
                ❌ Delete
              </button>
            </div>
          ))}
        </div>
      ) : (
        <p>No products available 😢</p>
      )}
    </div>
    
    </>
  );
}

export default Admin;

//
// 🎨 Styles
//

const buttonStyle = {
  padding: "10px 15px",
  marginRight: "10px",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  backgroundColor: "#4CAF50",
  color: "white",
  fontWeight: "bold",
};

const deleteButtonStyle = {
  marginTop: "10px",
  padding: "8px 12px",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  backgroundColor: "#ff4d4d",
  color: "white",
  fontWeight: "bold",
};

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
  gap: "15px",
};

const cardStyle = {
  border: "1px solid #ddd",
  borderRadius: "10px",
  padding: "10px",
  boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
  textAlign: "center",
  backgroundColor: "wheat",
  transition: "transform 0.3s ease, box-shadow 0.3s ease",
};

const imageStyle = {
  width: "100%",
  height: "150px",
  objectFit: "cover",
  borderRadius: "8px",
};
