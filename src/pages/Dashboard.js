import { useEffect, useState } from "react";
import API from "../api/api";

export default function Dashboard() {
  const [products, setProducts] = useState([]);
  const role = localStorage.getItem("role");

  useEffect(() => {
    API.get("/products")
      .then((res) => setProducts(res.data))
      .catch(() => alert("Error"));
  }, []);

  const deleteProduct = async (id) => {
    await API.delete(`/products/${id}`);
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <div>
      <h2>Products</h2>

      {products.map((p) => (
        <div key={p.id}>
          <h3>{p.name}</h3>
          <p>{p.description}</p>
          <p>₹{p.price}</p>

          {role === "ROLE_ADMIN" && (
            <button onClick={() => deleteProduct(p.id)}>Delete</button>
          )}
        </div>
      ))}
    </div>
  );
}