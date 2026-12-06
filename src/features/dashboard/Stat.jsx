import styled from "styled-components";
import { useAnimatedNumber } from "../../hooks/useAnimatedNumber";

const StyledStat = styled.div`
  background-color: var(--color-background-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-container);
  padding: 2rem 2.4rem;
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
  min-width: 0;
`;

const Title = styled.h3`
  font-size: var(--text-sm);
  font-weight: 500;
  color: var(--color-text-secondary);
`;

const Value = styled.p`
  font-size: var(--text-xl);
  line-height: 1.1;
  font-weight: 500;
  letter-spacing: -0.01em;
  font-variant-numeric: tabular-nums;
  color: var(--color-text-primary);
`;

const Note = styled.p`
  font-size: var(--text-xs);
  color: var(--color-text-muted);
`;

function Stat({ title, value, format = (v) => Math.round(v), note }) {
  const shown = useAnimatedNumber(value);
  return (
    <StyledStat>
      <Title>{title}</Title>
      <Value>{format(shown)}</Value>
      {note && <Note>{note}</Note>}
    </StyledStat>
  );
}

export default Stat;
