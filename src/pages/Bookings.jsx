import Heading from "../ui/Heading";
import BookingTable from "../features/bookings/BookingTable";
import BookingTableOperations from "../features/bookings/BookingTableOperations";
import styled from "styled-components";

const PageHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1.6rem;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: stretch;
  }
`;

const HeaderLeft = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
`;

const Subtitle = styled.p`
  font-size: var(--text-body);
  color: var(--color-text-secondary);
`;

function Bookings() {
  return (
    <>
      <PageHeader>
        <HeaderLeft>
          <Heading as="h1">Bookings</Heading>
          <Subtitle>Every reservation, from unconfirmed to checked out</Subtitle>
        </HeaderLeft>
        <BookingTableOperations />
      </PageHeader>

      <BookingTable />
    </>
  );
}

export default Bookings;
