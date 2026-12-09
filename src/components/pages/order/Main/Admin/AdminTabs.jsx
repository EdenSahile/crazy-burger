import React from "react";
import styled from "styled-components";
import Tab from "./Tab";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";
import { AiOutlinePlus } from "react-icons/ai";

import { theme } from "../../../../../theme";

export default function AdminTabs({ setIsCollapsed, isCollapsed }) {
  return (
    <AdminTabsStyled>
      <Tab
        Icon={isCollapsed ? <FiChevronUp /> : <FiChevronDown />}
        onClick={() => {
          setIsCollapsed((prev) => !prev);
        }}
        className={isCollapsed ? "is-active" : ""}
      />
      <Tab
        Icon={<AiOutlinePlus />}
        onClick={() => {
          setIsCollapsed((prev) => !prev);
        }}
        className={isCollapsed ? "is-active" : ""}
        label="Ajouter un produit"
      />
    </AdminTabsStyled>
  );
}

const AdminTabsStyled = styled.div`
  height: 43px;
  display: flex;

  .is-active {
    background-color: ${theme.colors.background_dark};
    color: ${theme.colors.white};
  }

  button {
    margin-left: 1px;
  }
`;
