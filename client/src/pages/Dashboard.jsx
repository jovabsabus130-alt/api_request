import { useEffect, useState } from "react";
import api from "../services/api";

function Dashboard() {
  const [message, setMessage] = useState("");
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await api.get("/users/dashboard");
        setMessage(response.data.message);
        setUser(response.data.user);
      } catch (error) {
        console.error("Dashboard fetch failed:", error);
      }
    };

    fetchDashboard();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Dashboard</h2>
      <p>{message}</p>

      {user && (
        <div>
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
        </div>
      )}
    </div>
  );
}

export default Dashboard;