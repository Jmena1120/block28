import { useState } from "react";
import { useAuth } from "./AuthContext";

export default function Entrance() {
  const [name, setName] = useState("");
  const { signup } = useAuth();

  function handleSubmit(event) {
    event.preventDefault();
    signup(name);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter username"
      />
      <button type="submit">Sign Up</button>
    </form>
  );
}