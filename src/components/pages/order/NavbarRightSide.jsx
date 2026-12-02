import React from "react";
import styled from "styled-components";
import { Link } from "react-router-dom";

export default function NavbarRightSide({ userName }) {
  return (
    <NavbarRightSideStyled>
      right-side
      <h1>Bonjour {userName}</h1>
      <Link to="/">
        <button> Déconnexion</button>
      </Link>
    </NavbarRightSideStyled>
  );
}

const NavbarRightSideStyled = styled.div`
  background-color: purple;
`;
