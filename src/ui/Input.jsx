import styled from "styled-components";

const Input = styled.input`
  border: 1px solid var(--color-border-control);
  background-color: var(--color-background-surface);
  border-radius: var(--border-radius-sm);
  padding: 0 1.2rem;
  height: var(--size-element-md);
  box-shadow: none;
  transition: var(--transition-surface);
  font-size: var(--text-body);

  &:focus {
    outline: none;
    border-color: var(--color-accent);
    box-shadow: 0 0 0 3px var(--color-brand-100);
  }

  &::placeholder {
    color: var(--color-text-muted);
  }
`;

export default Input;
