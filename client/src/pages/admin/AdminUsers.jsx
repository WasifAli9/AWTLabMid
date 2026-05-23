import { useEffect, useState } from "react";
import Alert from "../../components/Alert.jsx";
import DataTable from "../../components/DataTable.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import { getUsers } from "../../api/admin.js";

export default function AdminUsers() {
  const { token } = useAuth();
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    getUsers(token)
      .then((res) => setUsers(res.data))
      .catch((err) => setError(err.message));
  }, [token]);

  const columns = [
    { key: "name", label: "Name" },
    { key: "email", label: "Email" },
    { key: "phone", label: "Phone" },
    { key: "role", label: "Role" },
  ];

  return (
    <div className="page">
      <h1>Users</h1>
      <Alert message={error} />
      <DataTable columns={columns} rows={users} />
    </div>
  );
}
