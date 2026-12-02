import React from "react";
import styled from "styled-components";
import Profile from "./Profile";

export default function NavbarRightSide({ userName }) {
  return (
    <NavbarRightSideStyled>
      {/* <div className="admin-button">Admin Button</div> */}
      <Profile userName={userName} />
    </NavbarRightSideStyled>
  );
}

const NavbarRightSideStyled = styled.div`
  display: flex;
  align-items: center;
  padding-right: 50px;
  /* .admin-button {
    background-color: lightblue;
  } */
`;
