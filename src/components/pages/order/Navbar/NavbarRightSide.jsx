import React, { useState } from "react";
import styled from "styled-components";
import Profile from "./Profile";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ToggleButton from "./ToggleButton";
import { theme } from "../../../../theme";

export default function NavbarRightSide({ userName }) {
  const [isChecked, setIsChecked] = useState(false);

  const onToggle = () => {
    setIsChecked((prev) => !prev);
  };

  return (
    <NavbarRightSideStyled>
      <ToggleButton
        className="admin-button"
        isChecked={isChecked}
        onToggle={onToggle}
      />

      <Profile userName={userName} />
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

  .toaster {
    max-width: 300px;
  }

  .Toastify__toast.Toastify__toast-theme--dark.Toastify__toast--info {
    background: ${theme.colors.background_dark};
  }

  .body-toast {
    .Toastify__toast-icon.Toastify--animate-icon.Toastify__zoom-enter {
      margin-right: 20px;
      margin-left: 5px;
    }
    div {
      line-height: 1.3em;
    }
  }
`;
