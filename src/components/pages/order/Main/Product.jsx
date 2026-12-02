import React from "react";
import styled from "styled-components";

export default function Product({ title, imageSource, price, key }) {
  return (
    <ProductStyled className="produit" key={key}>
      <div className="image">
        <img src={imageSource} alt={title} />
      </div>
      <div className="info-text">
        <div className="title">{title}</div>
        <div className="description">
          <p className="price">{price}</p>
          <button className="add-button">Ajouter</button>
        </div>
      </div>
    </ProductStyled>
  );
}

const ProductStyled = styled.div`
  border: 1px solid purple;
  height: 330px;
  width: 240px;
  margin-top: 50px;
  padding: 20px;

  background-color: red;
  box-shadow: -8px 8px 20px 0px rgb(0 0 0 / 20%);

  .image {
    width: 200px;
    height: 145px;
    padding: 50px 20px 15px 20px;
    border: 1 px solid purple;
    margin-top: 30px;
    img {
      border: 1px solid green;
      width: 100%;
      height: 100%;
      object-fit: contain;
    }
  }

  .description {
    display: flex;
    justify-content: space-around;
  }
`;
