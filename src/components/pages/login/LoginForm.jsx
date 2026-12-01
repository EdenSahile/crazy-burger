import { useState } from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import { theme } from "../../../theme";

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
      <LoginFormStyled action="submit" onSubmit={handleSubmit}>
        <div>
          <h1>Bienvenue chez nous !</h1>
          <h2>Connectez-vous</h2>
        </div>
        <div>
          <input
            type="text"
            placeholder="Entrez votre prénom"
            value={name}
            onChange={handleChange}
            required
          />

          <button>Accéder à mon espace</button>
        </div>
      </LoginFormStyled>
    </>
  );
}

const LoginFormStyled = styled.form`
  background: green;
`;
