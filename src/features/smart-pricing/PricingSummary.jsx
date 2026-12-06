import styled from "styled-components";
import {
  HiOutlineArrowPath,
} from "react-icons/hi2";
import Button from "../../ui/Button";
import SpinnerMini from "../../ui/SpinnerMini";

const SummaryContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.6rem;
  margin-bottom: 2.4rem;
`;

const Banner = styled.div`
  background: var(--color-background-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-container);
  padding: 2rem 2.4rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1.6rem;
`;

const BannerText = styled.div`
  max-width: 64ch;

  & h3 {
    font-size: var(--text-md);
    font-weight: 500;
    color: var(--color-text-primary);
    margin-bottom: 0.4rem;
  }

  & p {
    font-size: var(--text-body);
    color: var(--color-text-secondary);
  }
`;


const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(22rem, 1fr));
  gap: 1.6rem;
`;

const StatCard = styled.div`
  background: var(--color-background-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-container);
  padding: 2rem 2.4rem;
  display: flex;
  flex-direction: column;
  gap: 0.8rem;

  & span:first-child {
    font-size: var(--text-sm);
    font-weight: 500;
    color: var(--color-text-secondary);
  }

  & strong {
    font-size: var(--text-xl);
    line-height: 1.1;
    font-weight: 500;
    font-variant-numeric: tabular-nums;
    color: ${(props) => props.$color || "var(--color-text-primary)"};
  }

  & small {
    font-size: var(--text-xs);
    color: var(--color-text-muted);
  }
`;

function PricingSummary({ suggestions, analytics, isFetching, onRefresh }) {
  const totalCabins = suggestions.length;

  // Calculate projected revenue delta assuming 60% average 30-day occupancy
  const projectedMonthlyDelta = suggestions.reduce((sum, s) => {
    const diffPerNight = s.suggestedPrice - s.currentPrice;
    return sum + diffPerNight * 18; // ~18 occupied nights/month
  }, 0);

  const avgChange =
    totalCabins > 0
      ? (
          suggestions.reduce((sum, s) => sum + s.changePercent, 0) / totalCabins
        ).toFixed(1)
      : 0;

  const avgOccupancy =
    analytics.length > 0
      ? (
          analytics.reduce((sum, a) => sum + a.occupancyRate, 0) /
          analytics.length
        ).toFixed(1)
      : 0;

  const highConfidenceCount = suggestions.filter(
    (s) => s.confidence === "high"
  ).length;

  return (
    <SummaryContainer>
      <Banner>
        <BannerText>
          <div>
            <h3>Suggested rates for {totalCabins} cabins</h3>
            <p>
              Based on past occupancy, how far ahead guests book and weekend
              demand. Nothing changes until you apply a rate.
            </p>
          </div>
        </BannerText>

        <Button
          variation="secondary"
          size="small"
          onClick={onRefresh}
          disabled={isFetching}
        >
          {isFetching ? <SpinnerMini /> : <HiOutlineArrowPath />}
          <span>{isFetching ? "Analysing" : "Run again"}</span>
        </Button>
      </Banner>

      <StatsGrid>
        <StatCard $color={projectedMonthlyDelta >= 0 ? "var(--color-green-700)" : "var(--color-red-700)"}>
          <span>Projected monthly change</span>
          <strong>
            {projectedMonthlyDelta >= 0 ? `+$${projectedMonthlyDelta.toLocaleString()}` : `-$${Math.abs(projectedMonthlyDelta).toLocaleString()}`}
          </strong>
          <small>At about 18 booked nights per cabin</small>
        </StatCard>

        <StatCard>
          <span>Average adjustment</span>
          <strong>{avgChange > 0 ? `+${avgChange}%` : `${avgChange}%`}</strong>
          <small>Across all cabins</small>
        </StatCard>

        <StatCard>
          <span>Occupancy</span>
          <strong>{avgOccupancy}%</strong>
          <small>Last 90 days</small>
        </StatCard>

        <StatCard>
          <span>High confidence</span>
          <strong>{highConfidenceCount} of {totalCabins}</strong>
          <small>Cabins with enough booking history</small>
        </StatCard>
      </StatsGrid>
    </SummaryContainer>
  );
}

export default PricingSummary;
