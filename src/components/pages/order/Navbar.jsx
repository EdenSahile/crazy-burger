import React from "react";
import styled from "styled-components";
import Logo from "../reusable-ui/Logo";
import NavbarRightSide from "./NavbarRightSide";
export default function Navbar({ userName }) {
  return (
    <NavbarStyled>
      <Logo />
      <NavbarRightSide userName={userName} />
    </NavbarStyled>
  );
}

const NavbarStyled = styled.nav`
  border: 1px solid blue;
  height: 10vh;
  display: flex;
  justify-content: space-between;
  padding: 0 20px;
  background-color: white;
`;
