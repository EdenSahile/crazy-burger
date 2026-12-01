import React from "react";
import styled from "styled-components";
import logo from "../../../assets/images/logo.png";

export default function Logo() {
  return (
    <LogoStyled>
      <span className="logoName">Crazy</span>

      <img src={logo} alt="Logo" />

      <span className="logoName">burger</span>
    </LogoStyled>
  );
}

const LogoStyled = styled.div`
  display: flex;
  align-items: center;

  .logoName {
    display: inline;
    text-align: center;
    color: #ffa01b;
    font-size: 90px;
    line-height: 1em;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 3.75px;
    font-family: "Amatic SC", cursive;
  }

  img {
    object-fit: contain;
    object-position: center;

    height: 150px;
    width: 200px;
    margin: 0 12.5px;
  }
`;
