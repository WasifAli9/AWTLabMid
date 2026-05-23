import { useEffect, useState } from "react";
import Alert from "../../components/Alert.jsx";
import ProductList from "../../components/ProductList.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import { createProduct, deleteProduct, getProducts, updateProduct } from "../../api/products.js";

const emptyForm = { fuelType: "diesel", stock: 1000, pricePerLitre: 360 };

export default function SupplierProducts() {
  const { token, user } = useAuth();
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);

  const load = () => {
    getProducts(token)
      .then((res) => setProducts(res.data.filter((p) => p.supplierId === user.id || user.role === "admin")))
      .catch((err) => setError(err.message));
  };

  useEffect(load, [token, user]);

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      if (editingId) await updateProduct(token, editingId, form);
      else await createProduct(token, form);
      setForm(emptyForm);
      setEditingId(null);
      setShowForm(false);
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleEdit = (p) => {
    setForm({ fuelType: p.fuelType, stock: p.stock, pricePerLitre: p.pricePerLitre });
    setEditingId(p.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this product?")) return;
    try {
      await deleteProduct(token, id);
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="page">
      <h1>Products</h1>
      <Alert message={error} />
      <button type="button" onClick={() => { setShowForm(true); setEditingId(null); setForm(emptyForm); }}>
        Add Product
      </button>
      {showForm && (
        <form className="form-card" onSubmit={handleSave}>
          <h2>{editingId ? "Edit" : "New"} Product</h2>
          <label>
            Fuel type
            <input value={form.fuelType} onChange={(e) => setForm({ ...form, fuelType: e.target.value })} />
          </label>
          <label>
            Stock
            <input type="number" value={form.stock} onChange={(e) => setForm({ ...form, stock: Number(e.target.value) })} />
          </label>
          <label>
            Price per litre
            <input type="number" value={form.pricePerLitre} onChange={(e) => setForm({ ...form, pricePerLitre: Number(e.target.value) })} />
          </label>
          <button type="submit">Save</button>
        </form>
      )}
      <ProductList products={products} canManage onEdit={handleEdit} onDelete={handleDelete} />
    </div>
  );
}
