import styled from "styled-components";
import HairlineFigure from "./HairlineFigure";

const StyledEmpty = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.4rem;
  padding: 3.2rem 2.4rem 4.8rem;
  text-align: center;
  background-color: var(--color-background-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-container);

  & h3 {
    font-size: var(--text-md);
    font-weight: 500;
    color: var(--color-text-primary);
  }

  & p {
    font-size: var(--text-body);
    color: var(--color-text-secondary);
  }
`;

const Figure = styled.div`
  width: 100%;
  max-width: 32rem;
`;

/* Every key still on the board: nothing booked, nothing out */
function Empty({ resourceName, title, children }) {
  return (
    <StyledEmpty>
      <Figure>
        <HairlineFigure name="keys" plate="var(--color-background-surface)" />
      </Figure>
      <h3>{title || `No ${resourceName} yet`}</h3>
      <p>{children || `When there are ${resourceName}, they will show up here`}</p>
    </StyledEmpty>
  );
}

export default Empty;
