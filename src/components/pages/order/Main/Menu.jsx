import React, { useState } from "react";
import styled from "styled-components";
import { fakeMenu1 } from "../../../../data/fakeMenu";

export default function Menu() {
  const [menu, setmenu] = useState(fakeMenu1);

  return <MenuStyled>{menu}</MenuStyled>;
}

const MenuStyled = styled.div`
  background-color: red;
`;
