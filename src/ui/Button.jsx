import { forwardRef } from "react";
import styled, { css } from "styled-components";
import { useUser } from "../features/authentication/useUser";
import { VISITOR_MESSAGE } from "../services/visitor";

const sizes = {
  small: css`
    font-size: var(--text-xs);
    height: 2.8rem;
    padding: 0 1rem;
    font-weight: 500;
    text-align: center;
  `,
  medium: css`
    font-size: var(--text-body);
    height: var(--size-element-md);
    padding: 0 1.6rem;
    font-weight: 500;
  `,
  large: css`
    font-size: var(--text-md);
    height: var(--size-element-lg);
    padding: 0 2.4rem;
    font-weight: 500;
  `,
};

const variations = {
  primary: css`
    color: var(--color-on-accent);
    background-color: var(--color-accent);
    border: 1px solid transparent;

    &:hover:not(:disabled) {
      background-color: var(--color-accent-hover);
    }
  `,
  secondary: css`
    color: var(--color-text-primary);
    background: var(--color-background-surface);
    border: 1px solid var(--color-border-control);

    &:hover:not(:disabled) {
      background-color: var(--color-background-muted);
    }
  `,
  danger: css`
    color: var(--color-background-surface);
    background-color: var(--color-red-700);
    border: 1px solid transparent;

    &:hover:not(:disabled) {
      background-color: var(--color-red-800);
    }
  `,
  accent: css`
    color: var(--color-accent-700);
    background: transparent;
    border: 1px solid var(--color-accent-500);

    &:hover:not(:disabled) {
      background-color: var(--color-accent-100);
    }
  `,
};

const StyledButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.8rem;
  border-radius: var(--radius-element);
  font-family: var(--font-ui);
  white-space: nowrap;
  cursor: pointer;
  transition: var(--transition-surface), transform var(--dur-fast) var(--ease);

  & svg {
    width: 1.6rem;
    height: 1.6rem;
  }

  &:active:not(:disabled) {
    transform: scale(0.98);
  }

  &:disabled {
    opacity: 0.55;
  }

  ${(props) => sizes[props.size]}
  ${(props) => variations[props.variation]}
`;

/*
  `write` marks a button that changes data. For a visitor in the read-only
  demo it stays visible but disabled, and says why on hover.
*/
const Button = forwardRef(function Button(
  { write = false, disabled, title, variation = "primary", size = "medium", ...props },
  ref
) {
  const { isVisitor } = useUser();
  const locked = write && isVisitor;
  if (locked) {
    delete props.as;
    delete props.to;
    delete props.onClick;
  }
  return (
    <StyledButton
      ref={ref}
      variation={variation}
      size={size}
      disabled={disabled || locked}
      title={locked ? VISITOR_MESSAGE : title}
      {...props}
    />
  );
});

export default Button;
