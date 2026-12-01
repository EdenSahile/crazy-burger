import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import PrimaryButton from "../reusable-ui/PrimaryButton";
import styled from "styled-components";

export default function OrderPage() {
  const { userName } = useParams();

  return (
    <div>
      <h1>Bonjour {userName}</h1>
      <Link to="/">
        {/* <button> Déconnexion</button> */}
        <OrderPageStyled label="Déconnexion" className="btn-deconnexion" />
      </Link>
    </div>
  );
}

const OrderPageStyled = styled(PrimaryButton)`
  background-color: red;
  width: 50%;
`;
