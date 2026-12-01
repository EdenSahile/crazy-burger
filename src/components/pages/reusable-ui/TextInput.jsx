import React from "react";
import styled from "styled-components";

export default function TextInput({ value, onChange, Icon, ...restProps }) {
  return (
    <TextInputStyled>
      {Icon && Icon}
      <input type="text" value={value} onChange={onChange} {...restProps} />
    </TextInputStyled>
  );
}

const TextInputStyled = styled.div`
  background-color: #fff;
  border-radius: 5px;
  display: flex;
  align-items: center;
  padding: 18px 24px;
  margin: 18px 0; // could be handled in Parent too
  /* white-space: nowrap; */

  input {
    border: none;
    font-size: 15px;
    color: #17161a;
    width: 100%;
    /* display: flex; */
  }
  .icon {
    font-size: 15px;
    margin-right: 8px;
    color: #93a2b1;
    /* min-width: 1em; // that way, the icon size is */
  }
  input::placeholder {
    background: white;
    color: lightgrey;
  }
`;
