import styled from "styled-components";
import LoginForm from "../features/authentication/LoginForm";
import Logo from "../ui/Logo";
import CabinsFigure from "../ui/CabinsFigure";
import Button from "../ui/Button";
import SpinnerMini from "../ui/SpinnerMini";
import { useVisitorLogin } from "../features/authentication/useVisitorLogin";

const LoginLayout = styled.main`
  min-height: 100vh;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr);
  background-color: var(--color-background-body);

  @media (max-width: 900px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const FormPanel = styled.section`
  display: flex;
  flex-direction: column;
  padding: 3.2rem 4.8rem;
  background-color: var(--color-background-surface);
  border-right: 1px solid var(--color-border);

  @media (max-width: 600px) {
    padding: 2.4rem;
  }
`;

const FormContainer = styled.div`
  margin: auto 0;
  width: 100%;
  max-width: 40rem;
  align-self: center;
  display: flex;
  flex-direction: column;
  gap: 3.2rem;
`;

const Intro = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.8rem;

  & h1 {
    font-family: var(--font-display);
    font-size: var(--text-2xl);
    font-weight: 400;
    line-height: 1.15;
    letter-spacing: -0.01em;
    color: var(--color-text-primary);
  }

  & p {
    font-size: var(--text-md);
    color: var(--color-text-secondary);
  }
`;

const Divider = styled.div`
  display: flex;
  align-items: center;
  gap: 1.2rem;
  font-size: var(--text-xs);
  color: var(--color-text-muted);

  &::before,
  &::after {
    content: "";
    flex: 1;
    height: 1px;
    background-color: var(--color-border);
  }
`;

const Demo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.2rem;

  & > button {
    width: 100%;
  }

  & p {
    font-size: var(--text-sm);
    color: var(--color-text-muted);
    text-align: center;
  }
`;

const Footnote = styled.p`
  font-size: var(--text-xs);
  color: var(--color-text-muted);
`;

const FigurePanel = styled.section`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4.8rem;

  @media (max-width: 900px) {
    display: none;
  }
`;

function Login() {
  const { enterDemo, isLoading } = useVisitorLogin();
  return (
    <LoginLayout>
      <FormPanel>
        <Logo />
        <FormContainer>
          <Intro>
            <h1>Sign in to the front desk</h1>
            <p>Bookings, check-ins and cabins for The Wild Oasis</p>
          </Intro>
          <LoginForm />
          <Demo>
            <Divider>or</Divider>
            <Button
              variation="secondary"
              size="large"
              onClick={() => enterDemo()}
              disabled={isLoading}
            >
              {isLoading ? <SpinnerMini /> : "View the live demo"}
            </Button>
            <p>Look around as a visitor. Nothing can be changed</p>
          </Demo>
        </FormContainer>
        <Footnote>Staff accounts only. Ask a manager for access.</Footnote>
      </FormPanel>

      <FigurePanel aria-hidden="false">
        <CabinsFigure />
      </FigurePanel>
    </LoginLayout>
  );
}

export default Login;
