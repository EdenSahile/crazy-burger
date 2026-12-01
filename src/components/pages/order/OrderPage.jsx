import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";

export default function OrderPage() {
  const { userName } = useParams();

  return (
    <div>
      <h1>Bonjour {userName}</h1>
      <Link to="/">
        <button> Déconnexion</button>
      </Link>
    </div>
  );
}
