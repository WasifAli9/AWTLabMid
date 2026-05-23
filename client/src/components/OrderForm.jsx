import { useState } from "react";

export default function OrderForm({ products, onSubmit, loading }) {
  const [fuelType, setFuelType] = useState(products[0]?.fuelType || "diesel");
  const [quantityLitres, setQuantityLitres] = useState(20);
  const [deliveryAddress, setDeliveryAddress] = useState("");

  const selected = products.find((p) => p.fuelType === fuelType);
  const estimated = selected ? selected.pricePerLitre * quantityLitres : 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ fuelType, quantityLitres: Number(quantityLitres), deliveryAddress });
  };

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <h2>Place Fuel Order</h2>
      <label>
        Fuel type
        <select value={fuelType} onChange={(e) => setFuelType(e.target.value)}>
          {products.map((p) => (
            <option key={p.id} value={p.fuelType}>
              {p.fuelType} (Rs {p.pricePerLitre}/L, {p.stock}L left)
            </option>
          ))}
        </select>
      </label>
      <label>
        Quantity (litres)
        <input
          type="number"
          min={1}
          value={quantityLitres}
          onChange={(e) => setQuantityLitres(e.target.value)}
        />
      </label>
      <label>
        Delivery address
        <input
          value={deliveryAddress}
          onChange={(e) => setDeliveryAddress(e.target.value)}
          placeholder="House 12, Street 5, Islamabad"
          required
        />
      </label>
      <p className="estimate">Estimated total: Rs {estimated}</p>
      <button type="submit" disabled={loading}>
        {loading ? "Placing..." : "Place Order"}
      </button>
    </form>
  );
}
