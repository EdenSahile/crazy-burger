import { useContext } from "react";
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
    currentTabSelected,
    setCurrentTabSelected,
  } = useContext(OrderContext);

  const selectTab = (tabSelected) => {
    setIsCollapsed(false);

    // if (tabSelected === "add") {
    //   setIsAddSelected(true);
    //   setIsEditSelected(false);
    // }

    // if (tabSelected === "edit") {
    //   setIsEditSelected(true);

    //   setIsAddSelected(false);
    // }

    setCurrentTabSelected(tabSelected);
  };

  const tabsConfig = [
    // {
    //   index: "collapse",
    //   label: "",
    //   Icon: isCollapsed ? <FiChevronUp /> : <FiChevronDown />,
    //   onClick: () => {
    //     setIsCollapsed((prev) => !prev);
    //   },
    //   className: isCollapsed ? "is-active" : "",
    // },
    {
      index: "add",
      label: "Ajouter un produit",
      Icon: <AiOutlinePlus />,
      className: currentTabSelected === "add" ? "is-active" : "",
    },
    {
      index: "edit",
      label: "Modifier un produit",
      Icon: <MdModeEditOutline />,
      className: currentTabSelected === "edit" ? "is-active" : "",
    },
  ];

  return (
    <AdminTabsStyled>
      <Tab
        Icon={isCollapsed ? <FiChevronUp /> : <FiChevronDown />}
        onClick={() => {
          setIsCollapsed((prev) => !prev);
        }}
        className={isCollapsed ? "is-active" : ""}
      />

      {tabsConfig.map(({ index, onClick, ...tabProps }) => {
        return (
          <Tab key={index} onClick={() => selectTab(index)} {...tabProps} />
        );
      })}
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
