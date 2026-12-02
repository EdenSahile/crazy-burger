import React, { useState } from "react";
import styled from "styled-components";
import { fakeMenu2 } from "../../../../data/fakeMenu";

export default function Menu() {
  const [menu, setmenu] = useState(fakeMenu2);

  return (
    <MenuStyled key>
      {menu.map((produit) => {
        return (
          <>
            <div className="card" key={produit.id}>
              <div>
                <img className="image-card" src={produit.imageSource} />
              </div>
              <div className="info-text">
                <div className="title">{produit.title}</div>
                <div className="description">
                  <p className="description-price">{produit.price}</p>
                  <button className="description-button">Ajouter</button>
                </div>
              </div>
            </div>
          </>
        );
      })}
    </MenuStyled>
  );
}

const MenuStyled = styled.div`
  background-color: red;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  gap: 76.67px;

  .card {
    border: 1px solid purple;
    height: 330px;
    width: 240px;
    margin-top: 50px;

    background-color: white;
  }

  .image-card {
    width: 200px;
    height: 145px;
    padding: 50px 20px 15px 20px;
    border: 1 px solid purple;
  }

  .description {
    display: flex;
    justify-content: space-around;
  }
`;
