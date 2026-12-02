import React, { useState } from "react";
import styled from "styled-components";
import { fakeMenu2 } from "../../../../data/fakeMenu";
import { theme } from "../../../../theme";

export default function Menu() {
  const [menu, setmenu] = useState(fakeMenu2);

  return (
    <MenuStyled key>
      {menu.map((produit) => {
        return (
          <>
            <div className="produit">
              <div className="image">
                <img src={produit.imageSource} alt={produit.title} />
              </div>
              <div className="info-text">
                <div className="title">{produit.title}</div>
                <div className="description">
                  <p className="price">{produit.price}</p>
                  <button className="add-button">Ajouter</button>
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
  background-color: ${theme.colors.background_white};

  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  gap: 76.67px;

  padding: 50px 50px 150px;

  box-shadow: 0px 8px 20px 8px rgba(0, 0, 0, 0.2) inset;

  .produit {
    border: 1px solid purple;
    height: 330px;
    width: 240px;
    margin-top: 50px;

    background-color: red;
    box-shadow: -8px 8px 20px 0px rgb(0 0 0 / 20%);

    .image {
      width: 200px;
      height: 145px;
      padding: 50px 20px 15px 20px;
      border: 1 px solid purple;
      img {
        border: 1px solid green;
        width: 100%;
        height: 100%;
      }
    }

    .description {
      display: flex;
      justify-content: space-around;
    }
  }
`;
