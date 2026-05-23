import { useEffect, useState } from "react";
import Alert from "../../components/Alert.jsx";
import OrderForm from "../../components/OrderForm.jsx";
import ProductList from "../../components/ProductList.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import { createOrder } from "../../api/orders.js";
import { getProducts } from "../../api/products.js";

export default function CustomerCatalog() {
  const { token } = useAuth();
  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getProducts(token)
      .then((res) => setProducts(res.data))
      .catch((err) => setError(err.message));
  }, [token]);

  const handleOrder = async (body) => {
    setLoading(true);
    setError("");
    setMessage("");
    try {
      const res = await createOrder(token, body);
      setMessage(`Order placed! ID: ${res.data.orderId}, Total: Rs ${res.data.totalAmount}`);
      const refreshed = await getProducts(token);
      setProducts(refreshed.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <h1>Fuel Catalog</h1>
      <Alert message={error} />
      <Alert message={message} type="success" />
      <ProductList products={products} canManage={false} />
      {products.length > 0 && <OrderForm products={products} onSubmit={handleOrder} loading={loading} />}
    </div>
  );
}
