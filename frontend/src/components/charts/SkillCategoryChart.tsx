import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { THEME_PALETTE } from "@/config/theme";
import { useTheme } from "@/hooks/useTheme";

interface SkillCategoryChartProps {
  categorizedSkills: Record<string, string[]>;
}

export function SkillCategoryChart({ categorizedSkills }: SkillCategoryChartProps) {
  const { resolvedTheme } = useTheme();
  const palette = THEME_PALETTE[resolvedTheme];

  const data = Object.entries(categorizedSkills).map(([category, skills]) => ({
    category,
    count: skills.length,
  }));

  if (data.length === 0) {
    return (
      <p className="py-12 text-center text-sm text-slate-500 dark:text-slate-400">
        No categorized skills available for this resume.
      </p>
    );
  }

  return (
    <div className="h-60 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 12, left: -16, bottom: 8 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={palette.border} />
          <XAxis
            dataKey="category"
            tick={{ fill: palette.muted, fontSize: 11 }}
            axisLine={{ stroke: palette.border }}
            tickLine={false}
          />
          <YAxis
            allowDecimals={false}
            tick={{ fill: palette.muted, fontSize: 11 }}
            axisLine={{ stroke: palette.border }}
            tickLine={false}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: palette.surface,
              borderColor: palette.border,
              color: palette.text,
              borderRadius: "0.5rem",
              fontSize: "0.75rem",
            }}
          />
          <Bar dataKey="count" fill={palette.secondary} radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
