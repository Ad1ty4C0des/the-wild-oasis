import styled from "styled-components";
import LoginForm from "../features/authentication/LoginForm";
import Logo from "../ui/Logo";
import CabinsFigure from "../ui/CabinsFigure";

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
