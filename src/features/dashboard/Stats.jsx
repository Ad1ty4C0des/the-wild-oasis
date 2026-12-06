import Stat from "./Stat";
import { formatCurrency } from "../../utils/helpers";

function Stats({ bookings, confirmedStays, numDays, cabinCount }) {
  const numBookings = bookings.length;
  const sales = bookings.reduce((acc, cur) => acc + cur.totalPrice, 0);
  const checkins = confirmedStays.length;
  const nights = confirmedStays.reduce((acc, cur) => acc + cur.numNights, 0);
  const occupation = nights / (numDays * cabinCount);

  return (
    <>
      <Stat title="Bookings" value={numBookings} note={`Made in the last ${numDays} days`} />
      <Stat
        title="Sales"
        value={sales}
        format={(v) => formatCurrency(Math.round(v))}
        note="Including extras"
      />
      <Stat title="Check-ins" value={checkins} note="Confirmed stays" />
      <Stat
        title="Occupancy"
        value={occupation * 100}
        format={(v) => Math.round(v) + "%"}
        note={`${nights} of ${numDays * cabinCount} cabin nights`}
      />
    </>
  );
}

export default Stats;
