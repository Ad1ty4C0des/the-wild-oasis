import styled from "styled-components";
import { useMoveBack } from "../hooks/useMoveBack";
import Heading from "../ui/Heading";
import Button from "../ui/Button";
import HairlineFigure from "../ui/HairlineFigure";
import { fadeRise } from "../styles/motion";

const StyledPageNotFound = styled.main`
  min-height: 100vh;
  background-color: var(--color-background-body);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4.8rem 2.4rem;
`;

const Box = styled.div`
  flex: 0 1 56rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 1.6rem;
  animation: ${fadeRise} 320ms var(--ease) both;

  & p {
    color: var(--color-text-secondary);
    font-size: var(--text-md);
    margin-bottom: 0.8rem;
  }
`;

const Figure = styled.div`
  width: 100%;
  max-width: 44rem;
`;

function PageNotFound() {
  const moveBack = useMoveBack();

  return (
    <StyledPageNotFound>
      <Box>
        <Figure>
          <HairlineFigure name="cabins" playOnce />
        </Figure>
        <Heading as="h1">No cabin at this address</Heading>
        <p>The page may have moved, or the link has a typo</p>
        <Button onClick={moveBack} size="large">
          Go back
        </Button>
      </Box>
    </StyledPageNotFound>
  );
}

export default PageNotFound;
