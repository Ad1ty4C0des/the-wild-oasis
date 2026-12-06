import styled from "styled-components";

const ButtonIcon = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--size-element-md);
  height: var(--size-element-md);
  background: none;
  border: 1px solid transparent;
  border-radius: var(--radius-element);
  transition: var(--transition-surface);

  &:hover {
    background-color: var(--color-background-muted);
  }

  & svg {
    width: 1.8rem;
    height: 1.8rem;
    stroke-width: 1.5;
    color: var(--color-text-secondary);
    transition: var(--transition-surface);
  }

  &:hover svg {
    color: var(--color-text-primary);
  }
`;

export default ButtonIcon;
