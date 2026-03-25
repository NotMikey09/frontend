import { useEffect, useState } from "react";
import API from "../api/api";

export default function Profile() {
  const [user, setUser] = useState({});

  useEffect(() => {
    API.get("/profile")
      .then((res) => setUser(res.data))
      .catch(() => alert("Error"));
  }, []);

  return (
    <div>
      <h2>Profile</h2>
      <p>Username: {user.username}</p>
      <p>Email: {user.email}</p>
    </div>
  );
}