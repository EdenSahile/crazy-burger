import React, { useState } from "react";
import styled from "styled-components";
import { fakeMenu2 } from "../../../../data/fakeMenu";
import { theme } from "../../../../theme";
import Product from "./Product";

export default function Menu() {
  const [menu, setmenu] = useState(fakeMenu2);

  return (
    <MenuStyled key>
      {menu.map((produit) => {
        return (
          <Product
            // title={produit.title}
            // imageSource={produit.imageSource}
            // price={produit.price}
            // key={produit.id}
            {...produit}
          />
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
`;
