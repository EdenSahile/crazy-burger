import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import PrimaryButton from "../reusable-ui/PrimaryButton";
import styled from "styled-components";

export default function OrderPage() {
  const { userName } = useParams();

  return (
    <OrderPageStyled>
      <div className="container">
        <div className="navbar">
          navbar
          <h1>Bonjour {userName}</h1>
          <Link to="/">
            <button> Déconnexion</button>
          </Link>
        </div>
        <div className="main">Main</div>
      </div>
    </OrderPageStyled>
  );
}

const OrderPageStyled = styled.div`
  background-color: orange;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;

  .container {
    background: red;
    height: 95vh;
    width: 1400px;
    display: flex;
    flex-direction: column;
  }

  .navbar {
    background: blue;
    height: 10vh;
  }
  .main {
    background-color: green;
    flex: 1;
  }
`;
