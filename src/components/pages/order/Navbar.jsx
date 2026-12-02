import React from "react";
import { Link } from "react-router-dom";
import styled from "styled-components";
import Logo from "../reusable-ui/Logo";
export default function Navbar({ userName }) {
  return (
    <NavbarStyled>
      <div className="left-side">left-side </div>
      <div className="right-side">
        right-side
        <h1>Bonjour {userName}</h1>
        <Link to="/">
          <button> Déconnexion</button>
        </Link>
      </div>
    </NavbarStyled>
  );
}

const NavbarStyled = styled.nav`
  border: 1px solid blue;
  height: 10vh;
  display: flex;
  justify-content: space-between;

  .left-side {
    background-color: pink;
  }
  .right-side {
    background-color: blue;
  }
`;
