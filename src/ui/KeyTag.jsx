import styled from "styled-components";

/* Signature: cabin numbers set like the brass key tags at the front desk */
const KeyTag = styled.span`
  display: inline-flex;
  align-items: center;
  height: 2.4rem;
  padding: 0 0.8rem;
  border-radius: 6px;
  border: 1px solid var(--color-border-emphasized);
  background-color: var(--color-background-muted);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  color: var(--color-text-primary);
  white-space: nowrap;
  justify-self: start;
`;

export default KeyTag;
