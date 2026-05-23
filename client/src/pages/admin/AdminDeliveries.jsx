import { useEffect, useState } from "react";
import Alert from "../../components/Alert.jsx";
import DataTable from "../../components/DataTable.jsx";
import StatusBadge from "../../components/StatusBadge.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import { getAllDeliveries } from "../../api/admin.js";

export default function AdminDeliveries() {
  const { token } = useAuth();
  const [deliveries, setDeliveries] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    getAllDeliveries(token)
      .then((res) => setDeliveries(res.data))
      .catch((err) => setError(err.message));
  }, [token]);

  const columns = [
    { key: "id", label: "Delivery ID" },
    { key: "orderId", label: "Order ID" },
    { key: "driverId", label: "Driver" },
    { key: "etaMinutes", label: "ETA" },
    { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
  ];

  return (
    <div className="page">
      <h1>All Deliveries</h1>
      <Alert message={error} />
      <DataTable columns={columns} rows={deliveries} />
    </div>
  );
}
