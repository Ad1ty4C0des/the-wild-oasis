import styled, { keyframes } from "styled-components";

/* Loading placeholders shaped like what is coming. The slow breathe runs only
   while data loads, and stops under reduced motion. */
const breathe = keyframes`
  from { opacity: 1; }
  to   { opacity: 0.55; }
`;

export const Block = styled.div`
  background-color: var(--color-background-muted);
  border-radius: ${(p) => p.$radius || "6px"};
  width: ${(p) => p.$w || "100%"};
  height: ${(p) => p.$h || "1.2rem"};
  animation: ${breathe} 900ms var(--ease) infinite alternate;
`;

const Card = styled.div`
  background-color: var(--color-background-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-container);
  padding: 2rem 2.4rem;
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
  grid-column: ${(p) => p.$span || "auto"};
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1.6rem;

  @media (max-width: 1200px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

export function DashboardSkeleton() {
  return (
    <Grid aria-busy="true" aria-label="Loading overview">
      {[0, 1, 2, 3].map((i) => (
        <Card key={i}>
          <Block $w="40%" />
          <Block $w="60%" $h="2.8rem" />
          <Block $w="70%" $h="1rem" />
        </Card>
      ))}
      <Card $span="1 / -1">
        <Block $w="20%" $h="1.8rem" />
        <Block $h="28rem" $radius="8px" />
      </Card>
      <Card $span="span 2">
        <Block $w="40%" $h="1.8rem" />
        {[0, 1, 2, 3].map((i) => (
          <Block key={i} $h="3.6rem" />
        ))}
      </Card>
      <Card $span="span 2">
        <Block $w="30%" $h="1.8rem" />
        <Block $h="24rem" $radius="8px" />
      </Card>
    </Grid>
  );
}

const TableBox = styled.div`
  background-color: var(--color-background-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-container);
  overflow: hidden;
`;

const TableRow = styled.div`
  display: grid;
  grid-template-columns: 0.6fr 2fr 2fr 1fr 1fr;
  gap: 2.4rem;
  align-items: center;
  min-height: ${(p) => (p.$head ? "4rem" : "6.4rem")};
  padding: 0 2.4rem;

  &:not(:last-child) {
    border-bottom: 1px solid var(--color-border);
  }
`;

export function TableSkeleton({ rows = 6 }) {
  return (
    <TableBox aria-busy="true" aria-label="Loading">
      <TableRow $head>
        {[0, 1, 2, 3, 4].map((i) => (
          <Block key={i} $w="50%" $h="1rem" />
        ))}
      </TableRow>
      {Array.from({ length: rows }, (_, r) => (
        <TableRow key={r}>
          <Block $w="4.8rem" $h="2.4rem" />
          <Block $w="70%" />
          <Block $w="80%" />
          <Block $w="6.4rem" $h="2.4rem" />
          <Block $w="50%" />
        </TableRow>
      ))}
    </TableBox>
  );
}
