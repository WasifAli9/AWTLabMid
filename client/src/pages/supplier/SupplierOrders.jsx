import { useEffect, useState } from "react";
import Alert from "../../components/Alert.jsx";
import DataTable from "../../components/DataTable.jsx";
import StatusBadge from "../../components/StatusBadge.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import { assignDriver, decideOrder, getSupplierOrders } from "../../api/suppliers.js";

export default function SupplierOrders() {
  const { token } = useAuth();
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const load = () => {
    getSupplierOrders(token)
      .then((res) => setOrders(res.data))
      .catch((err) => setError(err.message));
  };

  useEffect(load, [token]);

  const handleDecision = async (id, decision) => {
    try {
      await decideOrder(token, id, decision);
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleAssign = async (id) => {
    try {
      const res = await assignDriver(token, id);
      setMessage(`Driver assigned. Delivery ID: ${res.data.id}`);
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  const columns = [
    { key: "id", label: "Order ID" },
    { key: "fuelType", label: "Fuel" },
    { key: "quantityLitres", label: "Litres" },
    { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
    {
      key: "actions",
      label: "Actions",
      render: (r) => (
        <div className="row-actions">
          {r.status === "pending" && (
            <>
              <button type="button" onClick={() => handleDecision(r.id, "accept")}>
                Accept
              </button>
              <button type="button" className="danger" onClick={() => handleDecision(r.id, "reject")}>
                Reject
              </button>
            </>
          )}
          {r.status === "accepted" && (
            <button type="button" onClick={() => handleAssign(r.id)}>
              Assign Driver
            </button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="page">
      <h1>Incoming Orders</h1>
      <Alert message={error} />
      <Alert message={message} type="success" />
      <DataTable columns={columns} rows={orders} />
    </div>
  );
}
