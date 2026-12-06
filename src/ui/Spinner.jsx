import styled, { keyframes } from "styled-components";

const rotate = keyframes`
  to {
    transform: rotate(1turn)
  }
`;

const Spinner = styled.div`
  margin: 6.4rem auto;
  width: 3.2rem;
  aspect-ratio: 1;
  border-radius: 50%;
  border: 2px solid var(--color-grey-200);
  border-top-color: var(--color-accent);
  animation: ${rotate} 0.8s infinite linear;
`;

export default Spinner;
