import { useState } from "react";
import styled from "styled-components";
import HairlineFigure from "./HairlineFigure";
import KeyTag from "./KeyTag";

const Wrap = styled.div`
  width: 100%;
  max-width: 60rem;
`;

const Caption = styled.p`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  min-height: 2.4rem;
  font-size: var(--text-sm);
  color: var(--color-text-muted);
`;

/* The login's figure: the eight cabins, one lap on arrival */
function CabinsFigure() {
  const [read, setRead] = useState("rest");
  return (
    <Wrap>
      <HairlineFigure name="cabins" playOnce onRead={setRead} />
      <Caption aria-live="polite">
        {read && read !== "rest" ? (
          <>
            Cabin <KeyTag>{read}</KeyTag>
          </>
        ) : (
          "Eight cabins, one front desk"
        )}
      </Caption>
    </Wrap>
  );
}

export default CabinsFigure;
