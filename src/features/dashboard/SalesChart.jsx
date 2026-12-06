import styled from "styled-components";
import DashboardBox, { BoxHeader, BoxMeta } from "./DashboardBox";
import Heading from "../../ui/Heading";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { eachDayOfInterval, format, isSameDay, subDays } from "date-fns";
import { formatCurrency } from "../../utils/helpers";
import { prefersReducedMotion } from "../../styles/motion";

const StyledSalesChart = styled(DashboardBox)`
  grid-column: 1 / -1;

  & .recharts-cartesian-grid-horizontal line {
    stroke: var(--color-chart-grid);
  }
`;

const Legend = styled.ul`
  display: flex;
  gap: 2rem;
  font-size: var(--text-sm);
  color: var(--color-text-secondary);

  & li {
    display: flex;
    align-items: center;
    gap: 0.8rem;
  }
`;

const Key = styled.span`
  width: 1.2rem;
  height: 2px;
  border-radius: 1px;
  background-color: ${(p) => p.$color};
`;

const tick = {
  fill: "var(--color-chart-label)",
  fontSize: 11,
  fontFamily: "JetBrains Mono, monospace",
};

function SalesChart({ bookings, numDays }) {
  const allDates = eachDayOfInterval({
    start: subDays(new Date(), numDays - 1),
    end: new Date(),
  });

  const data = allDates.map((date) => {
    const day = bookings.filter((booking) =>
      isSameDay(date, new Date(booking.created_at))
    );
    return {
      label: format(date, "d MMM"),
      totalSales: day.reduce((acc, cur) => acc + cur.totalPrice, 0),
      extrasSales: day.reduce((acc, cur) => acc + cur.extrasPrice, 0),
    };
  });

  const total = data.reduce((acc, d) => acc + d.totalSales, 0);

  return (
    <StyledSalesChart>
      <BoxHeader>
        <div>
          <Heading as="h2">Sales</Heading>
          <BoxMeta>
            {formatCurrency(total)} from {format(allDates[0], "d MMM")} to{" "}
            {format(allDates.at(-1), "d MMM")}
          </BoxMeta>
        </div>
        <Legend>
          <li>
            <Key $color="var(--color-chart-primary)" /> Total
          </li>
          <li>
            <Key $color="var(--color-chart-label)" /> Extras
          </li>
        </Legend>
      </BoxHeader>

      <ResponsiveContainer height={280} width="100%">
        <AreaChart key={numDays} data={data} margin={{ top: 8, right: 4, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="salesFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--color-chart-primary)" stopOpacity={0.16} />
              <stop offset="100%" stopColor="var(--color-chart-primary)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis
            dataKey="label"
            tick={tick}
            tickLine={false}
            axisLine={false}
            minTickGap={24}
            dy={8}
          />
          <YAxis
            tick={tick}
            tickLine={false}
            axisLine={false}
            width={56}
            tickFormatter={(v) => `$${v >= 1000 ? `${v / 1000}k` : v}`}
          />
          <CartesianGrid vertical={false} />
          <Tooltip
            cursor={{ stroke: "var(--color-border-emphasized)" }}
            formatter={(value) => formatCurrency(value)}
            contentStyle={{
              backgroundColor: "var(--color-background-surface)",
              borderRadius: "8px",
              border: "1px solid var(--color-border-emphasized)",
              boxShadow: "var(--shadow-md)",
              fontFamily: "var(--font-ui)",
              fontSize: "13px",
              color: "var(--color-text-primary)",
            }}
            labelStyle={{ color: "var(--color-text-secondary)", marginBottom: 4 }}
          />
          <Area
            dataKey="totalSales"
            type="monotone"
            stroke="var(--color-chart-primary)"
            fill="url(#salesFill)"
            strokeWidth={2}
            name="Total"
            isAnimationActive={!prefersReducedMotion()}
            animationDuration={900}
            animationEasing="ease-out"
            activeDot={{ r: 4, strokeWidth: 0 }}
          />
          <Area
            dataKey="extrasSales"
            type="monotone"
            stroke="var(--color-chart-label)"
            fill="none"
            strokeWidth={1.5}
            strokeDasharray="4 4"
            name="Extras"
            isAnimationActive={!prefersReducedMotion()}
            animationDuration={900}
            animationBegin={150}
            animationEasing="ease-out"
            activeDot={{ r: 3, strokeWidth: 0 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </StyledSalesChart>
  );
}

export default SalesChart;
