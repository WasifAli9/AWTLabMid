import { useEffect, useState } from "react";
import Alert from "../../components/Alert.jsx";
import DataTable from "../../components/DataTable.jsx";
import StatusBadge from "../../components/StatusBadge.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import { getDriverDeliveries, setDriverAvailability, updateDeliveryStatus } from "../../api/drivers.js";

const STATUSES = ["assigned", "in_transit", "delivered", "closed"];

export default function DriverDeliveries() {
  const { token } = useAuth();
  const [deliveries, setDeliveries] = useState([]);
  const [available, setAvailable] = useState(true);
  const [error, setError] = useState("");

  const load = () => {
    getDriverDeliveries(token)
      .then((res) => setDeliveries(res.data))
      .catch((err) => setError(err.message));
  };

  useEffect(load, [token]);

  const handleStatus = async (id, status) => {
    try {
      await updateDeliveryStatus(token, id, status);
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  const toggleAvailability = async () => {
    const next = !available;
    try {
      await setDriverAvailability(token, next);
      setAvailable(next);
    } catch (err) {
      setError(err.message);
    }
  };

  const columns = [
    { key: "id", label: "Delivery ID" },
    { key: "orderId", label: "Order ID" },
    { key: "etaMinutes", label: "ETA (min)" },
    { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
    {
      key: "actions",
      label: "Update Status",
      render: (r) => (
        <select value={r.status} onChange={(e) => handleStatus(r.id, e.target.value)}>
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      ),
    },
  ];

  return (
    <div className="page">
      <h1>My Deliveries</h1>
      <Alert message={error} />
      <label className="toggle">
        <input type="checkbox" checked={available} onChange={toggleAvailability} />
        Available for assignments
      </label>
      <DataTable columns={columns} rows={deliveries} />
    </div>
  );
}
