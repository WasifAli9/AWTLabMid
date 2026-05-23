export default function ProductList({ products, onEdit, onDelete, canManage }) {
  if (!products?.length) return <p className="muted">No products found.</p>;

  return (
    <div className="card-grid">
      {products.map((p) => (
        <article key={p.id} className="card">
          <h3>{p.fuelType}</h3>
          <p>Stock: {p.stock} L</p>
          <p>Price: Rs {p.pricePerLitre}/L</p>
          {canManage && (
            <div className="card-actions">
              <button type="button" onClick={() => onEdit(p)}>
                Edit
              </button>
              <button type="button" className="danger" onClick={() => onDelete(p.id)}>
                Delete
              </button>
            </div>
          )}
        </article>
      ))}
    </div>
  );
}
