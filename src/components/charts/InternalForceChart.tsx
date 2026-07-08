import {
  Area,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { DiagramPoint } from "../../types/engineering";

interface InternalForceChartProps {
  data: DiagramPoint[];
  compact?: boolean;
}

export function InternalForceChart({ data, compact = false }: InternalForceChartProps) {
  return (
    <div className={compact ? "chart-wrap compact" : "chart-wrap"}>
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={data} margin={{ top: 18, right: 18, bottom: 12, left: 0 }}>
          <CartesianGrid stroke="rgba(145, 158, 171, 0.18)" strokeDasharray="4 4" />
          <XAxis dataKey="x" unit=" m" tick={{ fill: "var(--text-muted)", fontSize: 11 }} />
          <YAxis tick={{ fill: "var(--text-muted)", fontSize: 11 }} width={44} />
          <Tooltip
            contentStyle={{
              background: "var(--bg-panel)",
              border: "1px solid var(--line)",
              borderRadius: 8,
              color: "var(--text)",
            }}
            labelFormatter={(value) => `x = ${value} m`}
          />
          <Area
            type="monotone"
            dataKey="moment"
            name="M (kNm)"
            stroke="var(--accent-2)"
            fill="rgba(57, 211, 255, 0.16)"
            strokeWidth={2}
            animationDuration={500}
          />
          <Line
            type="monotone"
            dataKey="shear"
            name="Q (kN)"
            stroke="var(--danger)"
            strokeWidth={2}
            dot={false}
            animationDuration={500}
          />
          <Line
            type="monotone"
            dataKey="deflection"
            name="võng (mm)"
            stroke="var(--success)"
            strokeWidth={2}
            dot={false}
            animationDuration={500}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
