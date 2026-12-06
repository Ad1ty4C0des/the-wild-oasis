import styled from "styled-components";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from "recharts";
import Heading from "../../ui/Heading";
import DashboardBox, { BoxHeader, BoxMeta } from "./DashboardBox";
import { prefersReducedMotion } from "../../styles/motion";

const StyledDuration = styled(DashboardBox)`
  grid-column: 3 / span 2;

  @media (max-width: 1200px) {
    grid-column: 1 / -1;
  }

  & .recharts-cartesian-grid-horizontal line {
    stroke: var(--color-chart-grid);
  }
`;

const AxisNote = styled.p`
  margin-top: -1.2rem;
  text-align: center;
  font-size: var(--text-xs);
  color: var(--color-text-muted);
`;

const Empty = styled.p`
  font-size: var(--text-body);
  color: var(--color-text-muted);
`;

const BUCKETS = [
  { label: "1", long: "1 night", test: (n) => n === 1 },
  { label: "2", long: "2 nights", test: (n) => n === 2 },
  { label: "3", long: "3 nights", test: (n) => n === 3 },
  { label: "4–5", long: "4–5 nights", test: (n) => n >= 4 && n <= 5 },
  { label: "6–7", long: "6–7 nights", test: (n) => n >= 6 && n <= 7 },
  { label: "8–14", long: "8–14 nights", test: (n) => n >= 8 && n <= 14 },
  { label: "15–21", long: "15–21 nights", test: (n) => n >= 15 && n <= 21 },
  { label: "22+", long: "22+ nights", test: (n) => n >= 22 },
];

const mono = {
  fill: "var(--color-chart-label)",
  fontSize: 11,
  fontFamily: "JetBrains Mono, monospace",
};

function DurationChart({ confirmedStays }) {
  const data = BUCKETS.map((b) => ({
    label: b.label,
    long: b.long,
    value: confirmedStays.filter((s) => b.test(s.numNights)).length,
  }));
  const max = Math.max(...data.map((d) => d.value));
  const lead = data.find((d) => d.value === max && max > 0);

  return (
    <StyledDuration>
      <BoxHeader>
        <Heading as="h2">Length of stay</Heading>
        <BoxMeta>
          {lead ? `Most often ${lead.long}` : `${confirmedStays.length} stays`}
        </BoxMeta>
      </BoxHeader>

      {!lead ? (
        <Empty>No confirmed stays in this period</Empty>
      ) : (
        <>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={data} margin={{ top: 20, right: 0, left: 0, bottom: 0 }}>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="label"
                tick={mono}
                tickLine={false}
                axisLine={{ stroke: "var(--color-border-emphasized)" }}
                dy={6}
              />
              <Tooltip
                cursor={{ fill: "var(--color-background-muted)" }}
                labelFormatter={(_, p) => p?.[0]?.payload.long}
                formatter={(v) => [v, "Stays"]}
                contentStyle={{
                  backgroundColor: "var(--color-background-surface)",
                  borderRadius: "8px",
                  border: "1px solid var(--color-border-emphasized)",
                  boxShadow: "var(--shadow-md)",
                  fontSize: "13px",
                  color: "var(--color-text-primary)",
                }}
              />
              <Bar
                dataKey="value"
                radius={[6, 6, 2, 2]}
                maxBarSize={40}
                isAnimationActive={!prefersReducedMotion()}
                animationDuration={700}
                animationEasing="ease-out"
              >
                {data.map((d) => (
                  <Cell
                    key={d.label}
                    fill={
                      d === lead
                        ? "var(--color-chart-primary)"
                        : "var(--color-chart-secondary)"
                    }
                  />
                ))}
                <LabelList
                  dataKey="value"
                  position="top"
                  offset={8}
                  style={{ ...mono, fill: "var(--color-text-secondary)" }}
                  formatter={(v) => (v > 0 ? v : "")}
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <AxisNote>Nights per stay</AxisNote>
        </>
      )}
    </StyledDuration>
  );
}

export default DurationChart;
