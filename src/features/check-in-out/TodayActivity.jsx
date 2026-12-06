import styled from "styled-components";

import Heading from "../../ui/Heading";
import DashboardBox, { BoxHeader, BoxMeta } from "../dashboard/DashboardBox";
import { useTodaActivity } from "./useTodayActivity";
import Spinner from "../../ui/Spinner";
import TodayItem from "./TodayItem";
import HairlineFigure from "../../ui/HairlineFigure";

const StyledToday = styled(DashboardBox)`
  grid-column: 1 / span 2;
  max-height: 40rem;

  @media (max-width: 1200px) {
    grid-column: 1 / -1;
  }
`;

const TodayList = styled.ul`
  overflow-y: auto;
  overflow-x: clip;

  /* Removing scrollbars for webkit, firefox, and ms, respectively */
  &::-webkit-scrollbar {
    width: 0 !important;
  }
  scrollbar-width: none;
  -ms-overflow-style: none;
`;

const NoActivity = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  font-size: var(--text-body);
  color: var(--color-text-muted);

  & > div {
    width: 100%;
    max-width: 26rem;
  }
`;

function TodayActivity() {
  const { isLoading, activities } = useTodaActivity();

  return (
    <StyledToday>
      <BoxHeader>
        <Heading as="h2">Arrivals and departures</Heading>
        {!isLoading && <BoxMeta>{activities?.length ?? 0} today</BoxMeta>}
      </BoxHeader>

      {!isLoading ? (
        activities?.length > 0 ? (
          <TodayList>
            {activities.map((activity) => (
              <TodayItem activity={activity} key={activity.id} />
            ))}
          </TodayList>
        ) : (
          <NoActivity>
            <div>
              <HairlineFigure name="keys" plate="var(--color-background-surface)" />
            </div>
            Every key is on the board: no arrivals or departures today
          </NoActivity>
        )
      ) : (
        <Spinner />
      )}
    </StyledToday>
  );
}

export default TodayActivity;
