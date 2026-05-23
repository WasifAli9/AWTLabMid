import { useEffect, useState } from "react";
import Alert from "../../components/Alert.jsx";
import DataTable from "../../components/DataTable.jsx";
import StatusBadge from "../../components/StatusBadge.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import { getAllOrders } from "../../api/admin.js";

export default function AdminOrders() {
  const { token } = useAuth();
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    getAllOrders(token)
      .then((res) => setOrders(res.data))
      .catch((err) => setError(err.message));
  }, [token]);

  const columns = [
    { key: "id", label: "Order ID" },
    { key: "customerId", label: "Customer" },
    { key: "supplierId", label: "Supplier" },
    { key: "fuelType", label: "Fuel" },
    { key: "totalAmount", label: "Total" },
    { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
  ];

  return (
    <div className="page">
      <h1>All Orders</h1>
      <Alert message={error} />
      <DataTable columns={columns} rows={orders} />
    </div>
  );
}
