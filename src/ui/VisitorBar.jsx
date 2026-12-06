import styled from "styled-components";
import { HiOutlineEye } from "react-icons/hi2";
import { useUser } from "../features/authentication/useUser";
import { useLogout } from "../features/authentication/useLogout";

const Bar = styled.div`
  max-width: 144rem;
  margin: 0 auto 2.4rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  min-height: 4rem;
  padding: 0.8rem 1.2rem 0.8rem 1.4rem;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-element);
  background-color: var(--color-background-muted);
  font-size: var(--text-sm);
  color: var(--color-text-secondary);

  & svg {
    width: 1.6rem;
    height: 1.6rem;
    flex-shrink: 0;
    color: var(--color-accent);
  }

  & p {
    flex: 1;
  }

  & button {
    background: none;
    border: none;
    font-weight: 500;
    color: var(--color-text-primary);
    text-decoration: underline;
    text-underline-offset: 3px;
    border-radius: var(--radius-inner);
  }
`;

/* Shown only to visitors: says what the demo is, and the way out */
function VisitorBar() {
  const { isVisitor } = useUser();
  const { logout } = useLogout();
  if (!isVisitor) return null;
  return (
    <Bar role="status">
      <HiOutlineEye aria-hidden="true" />
      <p>You're viewing a read-only demo. Buttons that change data are switched off</p>
      <button onClick={logout}>Sign in as staff</button>
    </Bar>
  );
}

export default VisitorBar;
