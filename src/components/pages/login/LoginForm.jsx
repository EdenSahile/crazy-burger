import { useState } from "react";

export default function LoginForm() {
  const [name, setName] = useState("");

  const handleChange = (e) => {
    setName(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Bonjour ${name}`);
    setName("");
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
