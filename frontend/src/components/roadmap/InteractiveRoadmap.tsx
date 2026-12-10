import { useMemo } from "react";
import ReactFlow, {
  Background,
  Controls,
  MarkerType,
  type Edge,
  type Node,
} from "reactflow";
import "reactflow/dist/style.css";

import { THEME_PALETTE } from "@/config/theme";
import { useTheme } from "@/hooks/useTheme";

interface InteractiveRoadmapProps {
  targetRole: string;
  learningPath: string[];
  completedSkills: string[];
  onToggleSkill?: (skill: string) => void;
  heightClass?: string;
}

export function InteractiveRoadmap({
  targetRole,
  learningPath,
  completedSkills,
  onToggleSkill,
  heightClass = "h-80",
}: InteractiveRoadmapProps) {
  const { resolvedTheme } = useTheme();
  const palette = THEME_PALETTE[resolvedTheme];

  const { nodes, edges } = useMemo(() => {
    const builtNodes: Node[] = [
      {
        id: "start",
        position: { x: 20, y: 90 },
        data: { label: "Current Skills" },
        style: {
          background: palette.surface,
          color: palette.text,
          border: `1px solid ${palette.border}`,
          borderRadius: 10,
          padding: "8px 14px",
          fontSize: 12,
          fontWeight: 600,
        },
      },
    ];

    const builtEdges: Edge[] = [];
    let prevId = "start";

    learningPath.forEach((skill, idx) => {
      const nodeId = `skill-${skill}`;
      const done = completedSkills.includes(skill);
      builtNodes.push({
        id: nodeId,
        position: { x: 210 + idx * 190, y: idx % 2 === 0 ? 40 : 140 },
        data: { label: `${idx + 1}. ${skill}${done ? " ✓" : ""}` },
        style: {
          background: done ? palette.primary : palette.surface,
          color: done ? "#FFFFFF" : palette.text,
          border: `1.5px solid ${done ? palette.primary : palette.secondary}`,
          borderRadius: 10,
          padding: "8px 14px",
          fontSize: 12,
          fontWeight: 600,
          cursor: onToggleSkill ? "pointer" : "default",
        },
      });
      builtEdges.push({
        id: `e-${prevId}-${nodeId}`,
        source: prevId,
        target: nodeId,
        animated: !done,
        markerEnd: { type: MarkerType.ArrowClosed, color: palette.primary },
        style: { stroke: palette.primary },
      });
      prevId = nodeId;
    });

    const goalId = "goal";
    builtNodes.push({
      id: goalId,
      position: { x: 210 + learningPath.length * 190, y: 90 },
      data: { label: targetRole },
      style: {
        background: palette.secondary,
        color: "#FFFFFF",
        border: `1px solid ${palette.secondary}`,
        borderRadius: 10,
        padding: "8px 14px",
        fontSize: 12,
        fontWeight: 700,
      },
    });
    builtEdges.push({
      id: `e-${prevId}-${goalId}`,
      source: prevId,
      target: goalId,
      markerEnd: { type: MarkerType.ArrowClosed, color: palette.secondary },
      style: { stroke: palette.secondary },
    });

    return { nodes: builtNodes, edges: builtEdges };
  }, [completedSkills, learningPath, onToggleSkill, palette, targetRole]);

  return (
    <div
      className={`${heightClass} w-full overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800`}
    >
      <ReactFlow
        nodes={nodes}
        edges={edges}
        fitView
        onNodeClick={(_event, node) => {
          if (onToggleSkill && node.id.startsWith("skill-")) {
            onToggleSkill(node.id.replace("skill-", ""));
          }
        }}
      >
        <Background color={palette.border} gap={16} />
        <Controls />
      </ReactFlow>
    </div>
  );
}
