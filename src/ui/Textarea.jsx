import styled from "styled-components";

const Textarea = styled.textarea`
  padding: 0.8rem 1.2rem;
  border: 1px solid var(--color-border-control);
  border-radius: var(--border-radius-sm);
  background-color: var(--color-background-surface);
  box-shadow: none;
  width: 100%;
  height: 8rem;
  font-family: var(--font-ui);
  font-size: var(--text-body);
  transition: var(--transition-surface);

  &:focus {
    outline: none;
    border-color: var(--color-accent);
    box-shadow: 0 0 0 3px var(--color-brand-100);
  }

  &::placeholder {
    color: var(--color-text-muted);
  }
`;

export default Textarea;
