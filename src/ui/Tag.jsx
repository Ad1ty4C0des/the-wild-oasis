import styled from "styled-components";
import { fadeIn } from "../styles/motion";

const Tag = styled.span`
  width: fit-content;
  display: inline-flex;
  align-items: center;
  height: 2.4rem;
  padding: 0 0.8rem;
  border-radius: 6px;
  font-family: var(--font-ui);
  font-size: var(--text-xs);
  font-weight: 500;
  white-space: nowrap;
  animation: ${fadeIn} 240ms var(--ease) both;

  &::first-letter {
    text-transform: uppercase;
  }

  color: var(--color-${(props) => props.type}-700);
  background-color: var(--color-${(props) => props.type}-100);
`;

export default Tag;
