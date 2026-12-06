import styled, { css } from "styled-components";

/* Page titles use the display serif (the ledger); everything below is the UI face */
const Heading = styled.h1`
  ${(props) =>
    props.as === "h1" &&
    css`
      font-family: var(--font-display);
      font-size: var(--text-2xl);
      font-weight: 400;
      letter-spacing: -0.01em;
      line-height: 1.15;
    `}

  ${(props) =>
    props.as === "h2" &&
    css`
      font-family: var(--font-ui);
      font-size: var(--text-lg);
      font-weight: 500;
      line-height: 1.3;
    `}

  ${(props) =>
    props.as === "h3" &&
    css`
      font-family: var(--font-ui);
      font-size: var(--text-md);
      font-weight: 500;
      line-height: 1.4;
    `}

  ${(props) =>
    props.as === "h4" &&
    css`
      font-family: var(--font-display);
      font-size: var(--text-xl);
      font-weight: 400;
      text-align: center;
      line-height: 1.2;
    `}

  color: var(--color-text-primary);
`;

export default Heading;
