import { useEffect, useState } from "react";
import Alert from "../../components/Alert.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import { addAddress, getAddresses } from "../../api/customers.js";

export default function CustomerProfile() {
  const { token } = useAuth();
  const [addresses, setAddresses] = useState([]);
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const load = () => {
    getAddresses(token)
      .then((res) => setAddresses(res.data))
      .catch((err) => setError(err.message));
  };

  useEffect(load, [token]);

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      await addAddress(token, text);
      setText("");
      setMessage("Address added");
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="page">
      <h1>My Addresses</h1>
      <Alert message={error} />
      <Alert message={message} type="success" />
      <form className="form-inline" onSubmit={handleAdd}>
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="New address" required />
        <button type="submit">Add</button>
      </form>
      <ul className="list">
        {addresses.map((a) => (
          <li key={a.id}>{a.text}</li>
        ))}
      </ul>
    </div>
  );
}
