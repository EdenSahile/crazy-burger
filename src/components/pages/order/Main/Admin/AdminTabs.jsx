import React, { useContext, useState } from "react";
import styled from "styled-components";
import Tab from "./Tab";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";
import { AiOutlinePlus } from "react-icons/ai";
import { MdModeEditOutline } from "react-icons/md";
import { theme } from "../../../../../theme";
import OrderContext from "../../../../../context/OrderContext";

export default function AdminTabs() {
  const {
    isCollapsed,
    setIsCollapsed,
    isAddSelected,
    setIsAddSelected,
    isEditSelected,
    setIsEditSelected,
  } = useContext(OrderContext);

  const selectTab = (tabSelected) => {
    setIsCollapsed(false);

    if (tabSelected === "add") {
      setIsAddSelected((prev) => !prev);
      setIsEditSelected(false);
    }

    if (tabSelected === "edit") {
      setIsEditSelected((prev) => !prev);

      setIsAddSelected(false);
    }
  };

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
        // onClick={selectAddTab}
        onClick={() => selectTab("add")}
        className={isAddSelected ? "is-active" : ""}
        label="Ajouter un produit"
      />

      <Tab
        Icon={<MdModeEditOutline />}
        onClick={() => selectTab("edit")}
        className={isEditSelected ? "is-active" : ""}
        label="Modifer un produit"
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
