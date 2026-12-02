import React from "react";
import styled from "styled-components";
import logo from "../../../assets/images/logo.png";
import { theme } from "../../../theme/index.js";
export default function Logo() {
  return (
    <LogoStyled>
      <span className="logoTitle">Crazy</span>

      <img src={logo} alt="Logo" />

      <span className="logoTitle">burger</span>
    </LogoStyled>
  );
}

const LogoStyled = styled.div`
  display: flex;
  align-items: center;
  transform: scale(2.5);

  .logoTitle {
    color: ${theme.colors.primary};
    font-size: ${theme.fonts.size.P4};
    font-weight: ${theme.fonts.weights.bold};
    letter-spacing: 1.5px;
    vertical-align: top;

    font-family: "Amatic SC", sans-serif;
  }

  img {
    object-fit: contain;
    object-position: center;
    width: 80px;
    margin: 0 ${theme.gridUnit / 2};
  }
`;
