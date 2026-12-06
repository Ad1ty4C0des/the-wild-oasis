import styled from "styled-components";
import Tag from "../../ui/Tag";
import { Flag } from "../../ui/Flag";
import Button from "../../ui/Button";
import { Link } from "react-router-dom";
import CheckoutButton from "./CheckoutButton";

const StyledTodayItem = styled.li`
  display: grid;
  grid-template-columns: 8.8rem 2rem minmax(0, 1fr) 7.2rem 9.6rem;
  gap: 1.2rem;
  align-items: center;
  min-height: 5.2rem;
  font-size: var(--text-body);

  &:not(:last-child) {
    border-bottom: 1px solid var(--color-border);
  }

  & > a,
  & > button {
    justify-self: end;
  }
`;

const Guest = styled.div`
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const Nights = styled.div`
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
`;

function TodayItem({ activity }) {
  const { id, status, guests, numNights } = activity;
  return (
    <StyledTodayItem>
      {status === "unconfirmed" && <Tag type="green">Arriving</Tag>}
      {status === "checked-in" && <Tag type="blue">Departing</Tag>}

      <Flag src={guests.countryFlag} alt={`Flag of ${guests.country}`} />
      <Guest>{guests.fullName}</Guest>
      <Nights>{numNights} {numNights === 1 ? "night" : "nights"}</Nights>

      {status === "unconfirmed" && (
        <Button
          size="small"
          variation="primary"
          as={Link}
          to={`/checkin/${id}`}
          write
        >
          Check in
        </Button>
      )}
      {status === "checked-in" && (
        <CheckoutButton bookingId={id}></CheckoutButton>
      )}
    </StyledTodayItem>
  );
}

export default TodayItem;
