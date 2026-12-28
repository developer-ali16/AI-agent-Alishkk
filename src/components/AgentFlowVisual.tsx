import { useState } from 'react';
import { motion } from 'framer-motion';

interface FlowNode {
  id: 'planner' | 'agent' | 'tools' | 'results';
  step: string;
  label: string;
  summary: string;
  x: number;
  y: number;
  accent: 'blue' | 'yellow';
}

const FLOW_NODES: FlowNode[] = [
  {
    id: 'planner',
    step: '01',
    label: 'Planner',
    summary: 'Decomposes complex questions into ordered, parallelizable tasks.',
    x: 42,
    y: 120,
    accent: 'yellow',
  },
  {
    id: 'agent',
    step: '02',
    label: 'Agent',
    summary: 'Coordinates execution across tasks, reasoning steps, and shared context.',
    x: 162,
    y: 120,
    accent: 'blue',
  },
  {
    id: 'tools',
    step: '03',
    label: 'Tools',
    summary: 'Invokes APIs, retrieval pipelines, structured validators, and data stores.',
    x: 282,
    y: 120,
    accent: 'blue',
  },
  {
    id: 'results',
    step: '04',
    label: 'Results',
    summary: 'Synthesizes structured outputs, grounded reports, and verified actions.',
    x: 402,
    y: 120,
    accent: 'yellow',
  },
];

const SUPPORT_NODES = [
  { id: 'memory', label: 'Context & Memory', cx: 198, cy: 52, targetX: 204, targetY: 120 },
  { id: 'retrieval', label: 'RAG & Vector Search', cx: 318, cy: 52, targetX: 324, targetY: 120 },
  { id: 'eval', label: 'Evaluation & Checks', cx: 318, cy: 238, targetX: 324, targetY: 170 },
  { id: 'apis', label: 'Backend APIs', cx: 198, cy: 238, targetX: 204, targetY: 170 },
];

export function AgentFlowVisual() {
  const [selectedId, setSelectedId] = useState<FlowNode['id']>('agent');
  const activeNode = FLOW_NODES.find((node) => node.id === selectedId) ?? FLOW_NODES[1];

  return (
    <div className="flex h-full flex-col justify-between rounded-xl border border-[#E4E6EA] bg-[#F7F8FA] p-5 sm:p-6 dark:border-[#252D38] dark:bg-[#11161D]">
      {/* Top schematic header */}
      <div className="flex items-center justify-between border-b border-[#E4E6EA] pb-3 dark:border-[#252D38]">
        <span className="font-[family-name:var(--font-mono)] text-[11px] font-medium tracking-wide text-[#646464] dark:text-[#A0AAB6]">
          Workflow Architecture
        </span>
        <span className="font-[family-name:var(--font-mono)] text-[11px] text-[#646464] dark:text-[#A0AAB6]">
          Planner → Agent → Tools → Results
        </span>
      </div>

      {/* Main SVG graph */}
      <div className="relative my-4 flex-1 flex items-center justify-center rounded-lg border border-[#E4E6EA]/80 bg-white tech-dot-bg p-2 overflow-hidden dark:border-[#252D38] dark:bg-[#0D1218]">
        <svg
          viewBox="0 0 528 290"
          className="h-auto w-full max-w-[540px]"
          role="img"
          aria-label="Interactive multi-agent system diagram showing Planner connecting to Agent, Tools, and Results with supporting memory, retrieval, backend APIs, and evaluation nodes."
        >
          {/* Orthogonal dashed connectors for support nodes */}
          <g className="stroke-[#CBD1D9] dark:stroke-[#3A4554]" strokeWidth="1.25" strokeDasharray="3 3" fill="none">
            <path d="M 204 70 L 204 120" />
            <path d="M 324 70 L 324 120" />
            <path d="M 204 170 L 204 220" />
            <path d="M 324 170 L 324 220" />
          </g>

          {/* Subtle feedback return arc */}
          <path
            d="M 444 170 C 444 268, 84 268, 84 170"
            fill="none"
            className="stroke-[#E4E6EA] dark:stroke-[#252D38]"
            strokeWidth="1.25"
          />
          <motion.circle
            r="3"
            fill="#4584B6"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.75, 0.75, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'linear' }}
          >
            <animateMotion
              dur="5.5s"
              repeatCount="indefinite"
              path="M 444 170 C 444 268, 84 268, 84 170"
            />
          </motion.circle>

          {/* Primary sequential edges */}
          {[
            { d: 'M 126 145 L 162 145', delay: 0 },
            { d: 'M 246 145 L 282 145', delay: 0.75 },
            { d: 'M 366 145 L 402 145', delay: 1.5 },
          ].map((edge, idx) => (
            <g key={idx}>
              <path d={edge.d} stroke="#4584B6" strokeWidth="1.75" fill="none" />
              {/* Arrowhead */}
              <polygon
                points={`${[162, 282, 402][idx] - 5},141 ${[162, 282, 402][idx]},145 ${[162, 282, 402][idx] - 5},149`}
                fill="#4584B6"
              />
              {/* Traveling pulse */}
              <circle r="3.2" fill="#FFDE57" stroke="#14171A" strokeWidth="0.75">
                <animateMotion dur="2.6s" begin={`${edge.delay}s`} repeatCount="indefinite" path={edge.d} />
              </circle>
            </g>
          ))}

          {/* Support sub-nodes */}
          {SUPPORT_NODES.map((sub) => (
            <g key={sub.id}>
              <rect
                x={sub.cx - 52}
                y={sub.cy - 18}
                width="116"
                height="34"
                rx="6"
                className="fill-[#F7F8FA] stroke-[#D8DCE2] dark:fill-[#161D27] dark:stroke-[#2E3846]"
                strokeWidth="1"
              />
              <text
                x={sub.cx + 6}
                y={sub.cy + 3}
                textAnchor="middle"
                className="fill-[#646464] dark:fill-[#A0AAB6]"
                fontSize="10.2"
                fontFamily="IBM Plex Mono, monospace"
                fontWeight="500"
              >
                {sub.label}
              </text>
            </g>
          ))}

          {/* Primary interactive nodes */}
          {FLOW_NODES.map((node) => {
            const isSelected = node.id === selectedId;
            return (
              <g
                key={node.id}
                onClick={() => setSelectedId(node.id)}
                onMouseEnter={() => setSelectedId(node.id)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label={`Inspect ${node.label} stage`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedId(node.id);
                  }
                }}
              >
                {/* Node subtle halo on active */}
                {isSelected && (
                  <rect
                    x={node.x - 4}
                    y={node.y - 4}
                    width="92"
                    height="58"
                    rx="10"
                    fill={node.accent === 'yellow' ? 'rgba(255, 222, 87, 0.25)' : 'rgba(69, 132, 182, 0.2)'}
                  />
                )}
                <rect
                  x={node.x}
                  y={node.y}
                  width="84"
                  height="50"
                  rx="7"
                  className={
                    isSelected
                      ? 'fill-[#14171A] stroke-[#14171A] dark:fill-[#4584B6] dark:stroke-[#6BA5D4]'
                      : 'fill-white stroke-[#4584B6] dark:fill-[#161D27] dark:stroke-[#4584B6]'
                  }
                  strokeWidth={isSelected ? '1.5' : '1.25'}
                />
                {/* Top indicator bar */}
                <rect
                  x={node.x + 10}
                  y={node.y + 8}
                  width="20"
                  height="3"
                  rx="1.5"
                  fill={node.accent === 'yellow' ? '#FFDE57' : isSelected ? '#FFFFFF' : '#4584B6'}
                />
                <text
                  x={node.x + 74}
                  y={node.y + 13}
                  textAnchor="end"
                  className={isSelected ? 'fill-[#DCE6F0]' : 'fill-[#646464] dark:fill-[#A0AAB6]'}
                  fontSize="9"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {node.step}
                </text>
                <text
                  x={node.x + 42}
                  y={node.y + 34}
                  textAnchor="middle"
                  className={isSelected ? 'fill-white' : 'fill-[#14171A] dark:fill-[#F0F3F7]'}
                  fontSize="12"
                  fontFamily="Bricolage Grotesque, sans-serif"
                  fontWeight="600"
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Interactive stage selector + description */}
      <div className="space-y-3 border-t border-[#E4E6EA] pt-3.5 dark:border-[#252D38]">
        <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Workflow stages">
          {FLOW_NODES.map((node) => {
            const isSelected = node.id === selectedId;
            return (
              <button
                key={node.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(node.id)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4584B6] ${
                  isSelected
                    ? 'bg-[#14171A] text-white dark:bg-[#FFDE57] dark:text-[#14171A]'
                    : 'bg-white border border-[#E4E6EA] text-[#646464] hover:text-[#14171A] hover:border-[#4584B6] dark:border-[#252D38] dark:bg-[#161D27] dark:text-[#A0AAB6] dark:hover:text-[#F0F3F7] dark:hover:border-[#6BA5D4]'
                }`}
              >
                {node.step}. {node.label}
              </button>
            );
          })}
        </div>
        <p className="min-h-[2.5rem] text-xs leading-relaxed text-[#646464] dark:text-[#A0AAB6]">
          <span className="font-semibold text-[#14171A] dark:text-[#F0F3F7]">
            {activeNode.label}:
          </span>{' '}
          {activeNode.summary}
        </p>
      </div>
    </div>
  );
}
