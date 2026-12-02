import React from "react";
import styled from "styled-components";
import { theme } from "../../../theme";

export default function TextInput({ value, onChange, Icon, ...restProps }) {
  return (
    <TextInputStyled>
      {Icon && Icon}
      <input type="text" value={value} onChange={onChange} {...restProps} />
    </TextInputStyled>
  );
}

const TextInputStyled = styled.div`
  background-color: ${theme.colors.white};
  border-radius: ${theme.borderRadius.round};
  display: flex;
  align-items: center;
  padding: 18px 24px;
  margin: 18px 0; // could be handled in Parent too
  /* white-space: nowrap; */

  input {
    border: none;
    font-size: 15px;
    color: ${theme.colors.dark};
    width: 100%;
    /* display: flex; */
  }
  .icon {
    font-size: ${theme.fonts.size.P0};
    margin-right: 8px;
    color: ${theme.colors.greySemiDark};
    /* min-width: 1em; // that way, the icon size is */
  }
  input::placeholder {
    background: ${theme.colors.white};
    color: ${theme.colors.greyExtraLightgreyLight};
  }
`;
