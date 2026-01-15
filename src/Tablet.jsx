import { useAuth } from "./AuthContext";

export default function Tablet() {
  const { authenticate } = useAuth();

  function handleSubmit(event) {
    event.preventDefault();
    authenticate();
  }

  return (
    <form onSubmit={handleSubmit}>
      <button type="submit">Authenticate</button>
    </form>
  );
}

