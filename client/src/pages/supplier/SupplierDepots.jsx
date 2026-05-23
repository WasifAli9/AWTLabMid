import { useEffect, useState } from "react";
import Alert from "../../components/Alert.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import { createDepot, deleteDepot, getDepots, updateDepot } from "../../api/depots.js";

const empty = { name: "", serviceArea: "", diesel: 360, petrol: 340, super: 390 };

export default function SupplierDepots() {
  const { token, user } = useAuth();
  const [depots, setDepots] = useState([]);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");

  const load = () => {
    getDepots(token)
      .then((res) => setDepots(res.data.filter((d) => d.supplierId === user.id)))
      .catch((err) => setError(err.message));
  };

  useEffect(load, [token, user]);

  const handleSave = async (e) => {
    e.preventDefault();
    const body = {
      name: form.name,
      serviceArea: form.serviceArea,
      prices: { diesel: form.diesel, petrol: form.petrol, super: form.super },
    };
    try {
      if (editingId) await updateDepot(token, editingId, body);
      else await createDepot(token, body);
      setForm(empty);
      setEditingId(null);
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="page">
      <h1>Depots</h1>
      <Alert message={error} />
      <form className="form-card" onSubmit={handleSave}>
        <h2>{editingId ? "Edit" : "New"} Depot</h2>
        <label>
          Name
          <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
        </label>
        <label>
          Service area
          <input value={form.serviceArea} onChange={(e) => setForm({ ...form, serviceArea: e.target.value })} required />
        </label>
        <button type="submit">Save</button>
      </form>
      <div className="card-grid">
        {depots.map((d) => (
          <article key={d.id} className="card">
            <h3>{d.name}</h3>
            <p>{d.serviceArea}</p>
            <p>
              Diesel: {d.prices?.diesel} | Petrol: {d.prices?.petrol} | Super: {d.prices?.super}
            </p>
            <div className="card-actions">
              <button type="button" onClick={() => { setEditingId(d.id); setForm({ name: d.name, serviceArea: d.serviceArea, diesel: d.prices.diesel, petrol: d.prices.petrol, super: d.prices.super }); }}>
                Edit
              </button>
              <button type="button" className="danger" onClick={() => deleteDepot(token, d.id).then(load)}>
                Delete
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
