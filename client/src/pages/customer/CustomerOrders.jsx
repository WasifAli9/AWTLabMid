import { useEffect, useState } from "react";
import Alert from "../../components/Alert.jsx";
import DataTable from "../../components/DataTable.jsx";
import StatusBadge from "../../components/StatusBadge.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import { cancelOrder, getMyOrders } from "../../api/orders.js";

export default function CustomerOrders() {
  const { token, user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");

  const load = () => {
    getMyOrders(token)
      .then((res) => setOrders(res.data.filter((o) => o.customerId === user.id)))
      .catch((err) => setError(err.message));
  };

  useEffect(load, [token, user.id]);

  const handleCancel = async (id) => {
    try {
      await cancelOrder(token, id);
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  const columns = [
    { key: "id", label: "Order ID" },
    { key: "fuelType", label: "Fuel" },
    { key: "quantityLitres", label: "Litres" },
    { key: "totalAmount", label: "Total (Rs)" },
    { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
    {
      key: "actions",
      label: "Actions",
      render: (r) =>
        !["delivered", "cancelled"].includes(r.status) ? (
          <button type="button" className="danger" onClick={() => handleCancel(r.id)}>
            Cancel
          </button>
        ) : (
          "-"
        ),
    },
  ];

  return (
    <div className="page">
      <h1>My Orders</h1>
      <Alert message={error} />
      <DataTable columns={columns} rows={orders} />
    </div>
  );
}
