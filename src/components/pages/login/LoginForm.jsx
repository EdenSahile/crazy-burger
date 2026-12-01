import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function LoginForm() {
  const [name, setName] = useState("");

  const navigate = useNavigate();

  const handleChange = (e) => {
    setName(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setName("");
    navigate(`/order/${name}`);
  };

  return (
    <>
      <form action="submit" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Entre ton prénom"
          value={name}
          onChange={handleChange}
          required
        />

        <button>Accéder à votre espace</button>
      </form>
    </>
  );
}
