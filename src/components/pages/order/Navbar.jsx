import React from "react";
import styled from "styled-components";
import Logo from "../reusable-ui/Logo";
import NavbarRightSide from "./NavbarRightSide";
import { theme } from "../../../theme";
import { refreshPage } from "../../../utils/window";

export default function Navbar({ userName }) {
  return (
    <NavbarStyled>
      <Logo className={"logo-order-page"} onClick={refreshPage} />
      <NavbarRightSide userName={userName} />
    </NavbarStyled>
  );
}

const NavbarStyled = styled.nav`
  height: 10vh;
  display: flex;
  justify-content: space-between;
  padding: 0 20px;
  background-color: ${theme.colors.white};
  border-top-left-radius: ${theme.borderRadius.extraRound};
  border-top-right-radius: ${theme.borderRadius.extraRound};

  .logo-order-page {
    cursor: pointer;
  }
`;
