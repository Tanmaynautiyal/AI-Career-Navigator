import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

import { THEME_PALETTE } from "@/config/theme";
import { useTheme } from "@/hooks/useTheme";
import { formatPercent } from "@/utils/formatters";

interface SkillMatchGaugeChartProps {
  score: number;
  targetRole: string;
}

export function SkillMatchGaugeChart({ score, targetRole }: SkillMatchGaugeChartProps) {
  const { resolvedTheme } = useTheme();
  const palette = THEME_PALETTE[resolvedTheme];
  const clamped = Math.max(0, Math.min(100, score));

  const data = [
    { name: "Matched", value: clamped },
    { name: "Remaining", value: Math.max(0, 100 - clamped) },
  ];

  return (
    <div className="flex flex-col items-center">
      <div className="relative h-52 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              innerRadius={62}
              outerRadius={82}
              startAngle={90}
              endAngle={-270}
              stroke="none"
            >
              <Cell fill={palette.primary} />
              <Cell fill={palette.border} />
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: palette.surface,
                borderColor: palette.border,
                color: palette.text,
                borderRadius: "0.5rem",
                fontSize: "0.75rem",
              }}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-display text-2xl font-bold">{formatPercent(clamped)}</span>
          <span className="text-xs text-slate-500 dark:text-slate-400">Match Score</span>
        </div>
      </div>
      <p className="text-xs text-slate-500 dark:text-slate-400">
        Target: <strong className="text-daylight-text dark:text-midnight-text">{targetRole}</strong>
      </p>
    </div>
  );
}
