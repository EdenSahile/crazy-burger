import styled from "styled-components";
import LoginForm from "./LoginForm";
import Logo from "../reusable-ui/Logo";
import burgerBackground from "../../../../public/images/burger-background.jpg";

export default function LoginPage() {
  return (
    <LoginPageStyled>
      <Logo className="logo-login-page" />
      <LoginForm />
    </LoginPageStyled>
  );
}

const LoginPageStyled = styled.main`
  position: relative;
  width: 100%;
  min-height: 100svh;

  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 40px;

  background:
    linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)),
    url(${burgerBackground}) center / cover no-repeat;

  .logo-login-page {
    transform: scale(2.5);
  }
`;
