import { useState } from "react";
import Button from "../../ui/Button";
import Input from "../../ui/Input";
import { useLogin } from "./useLogin";
import SpinnerMini from "../../ui/SpinnerMini";
import styled from "styled-components";

const StyledLoginForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.6rem;
`;

const FormField = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
`;

const Label = styled.label`
  font-size: var(--text-sm);
  font-weight: 500;
  color: var(--color-text-primary);
`;

const StyledInput = styled(Input)`
  height: var(--size-element-lg);
  font-size: var(--text-md);
`;

const SubmitButton = styled(Button)`
  width: 100%;
  margin-top: 0.8rem;
`;

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login, isLoading } = useLogin();

  function handleSubmit(e) {
    e.preventDefault();
    if (!email || !password) return;
    login(
      { email, password },
      {
        onSettled: () => {
          setEmail("");
          setPassword("");
        },
      }
    );
  }

  return (
    <StyledLoginForm onSubmit={handleSubmit}>
      <FormField>
        <Label htmlFor="email">Email</Label>
        <StyledInput
          type="email"
          id="email"
          placeholder="you@thewildoasis.com"
          autoComplete="username"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={isLoading}
        />
      </FormField>
      <FormField>
        <Label htmlFor="password">Password</Label>
        <StyledInput
          type="password"
          id="password"
                    autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          disabled={isLoading}
        />
      </FormField>
      <SubmitButton size="large" disabled={isLoading}>
        {!isLoading ? "Sign in" : <SpinnerMini />}
      </SubmitButton>
    </StyledLoginForm>
  );
}

export default LoginForm;
