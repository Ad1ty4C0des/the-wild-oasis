import styled from "styled-components";

const DashboardBox = styled.section`
  background-color: var(--color-background-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-container);
  padding: 2.4rem;

  display: flex;
  flex-direction: column;
  gap: 2rem;
  min-width: 0;

  @media (max-width: 600px) {
    padding: 2rem 1.6rem;
  }
`;

export const BoxHeader = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1.6rem;
`;

export const BoxMeta = styled.span`
  font-size: var(--text-sm);
  color: var(--color-text-muted);
  font-variant-numeric: tabular-nums;
`;

export default DashboardBox;
