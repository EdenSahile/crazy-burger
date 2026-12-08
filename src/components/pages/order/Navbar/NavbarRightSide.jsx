import React, { useState } from "react";
import styled from "styled-components";
import Profile from "./Profile";
import { toast } from "react-toastify";
import ToggleButton from "./ToggleButton";
import ToastAdmin from "./ToastAdmin";

export default function NavbarRightSide({ userName }) {
  const [isModeAdmin, setIsModeAdmin] = useState(false);

  const onToggle = () => {
    setIsModeAdmin((prev) => !prev);

    if (!isModeAdmin) {
      toast.info("Mode admin activé", {
        // icon: <FaUserSecret size={30} />,
        theme: "dark",
        position: "bottom-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
      });
    }
  };

  return (
    <NavbarRightSideStyled>
      <ToggleButton
        className="admin-button"
        isModeAdmin={isModeAdmin}
        onToggle={onToggle}
        labelIfChecked="Désactiver le mode admin"
        labelIfUnchecked="Activer le mode admin"
      />

      <Profile userName={userName} />
      <ToastAdmin />
    </NavbarRightSideStyled>
  );
}

const NavbarRightSideStyled = styled.div`
  display: flex;
  align-items: center;
  padding-right: 50px;

  .admin-button {
    background-color: lightblue;
  }
`;
