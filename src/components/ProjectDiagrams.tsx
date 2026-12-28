import type { ProjectItem } from '../data/portfolioData';

export function ProjectDiagram({ id, isDark }: { id: ProjectItem['id']; isDark: boolean }) {
  const cardFill = isDark ? '#161D27' : '#FFFFFF';
  const inkFill = isDark ? '#4584B6' : '#14171A';
  const textPrimary = isDark ? '#F0F3F7' : '#14171A';
  const mutedLine = isDark ? '#2E3846' : '#CBD1D9';
  const barTrack = isDark ? '#252D38' : '#E4E6EA';

  if (id === 'mace') {
    return (
      <div className="relative flex h-44 w-full items-center justify-center overflow-hidden border-b border-[#E4E6EA] bg-[#F7F8FA] tech-dot-bg px-4 dark:border-[#252D38] dark:bg-[#0D1218]">
        <svg
          viewBox="0 0 380 140"
          className="h-auto w-full max-w-[360px]"
          role="img"
          aria-label="MACE diagram showing Planner splitting a research question into parallel concurrent agent tasks that merge into a final report."
        >
          {/* Connector lines */}
          <g stroke="#4584B6" strokeWidth="1.25" fill="none">
            <path d="M 88 70 L 128 70" />
            <path d="M 128 70 C 145 70, 145 30, 166 30" />
            <path d="M 128 70 L 166 70" />
            <path d="M 128 70 C 145 70, 145 110, 166 110" />
            <path d="M 248 30 C 268 30, 268 70, 286 70" />
            <path d="M 248 70 L 286 70" />
            <path d="M 248 110 C 268 110, 268 70, 286 70" />
          </g>

          {/* Animated task packet */}
          <circle r="2.8" fill="#FFDE57" stroke="#14171A" strokeWidth="0.6">
            <animateMotion dur="3.2s" repeatCount="indefinite" path="M 88 70 L 128 70 L 166 70 L 248 70 L 286 70" />
          </circle>

          {/* Planner */}
          <rect x="14" y="48" width="74" height="44" rx="6" fill={inkFill} />
          <rect x="24" y="56" width="18" height="3" rx="1.5" fill="#FFDE57" />
          <text
            x="51"
            y="77"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="11"
            fontFamily="Bricolage Grotesque, sans-serif"
            fontWeight="600"
          >
            Planner
          </text>

          {/* Parallel Agents */}
          {[
            { y: 14, label: 'Agent Task A' },
            { y: 54, label: 'Agent Task B' },
            { y: 94, label: 'Agent Task C' },
          ].map((task, idx) => (
            <g key={task.label}>
              <rect
                x="166"
                y={task.y}
                width="82"
                height="32"
                rx="5"
                fill={cardFill}
                stroke={idx === 1 ? '#4584B6' : mutedLine}
                strokeWidth="1.2"
              />
              <rect
                x="174"
                y={task.y + 13}
                width="6"
                height="6"
                rx="1.5"
                fill={idx === 0 ? '#FFDE57' : '#4584B6'}
              />
              <text
                x="186"
                y={task.y + 19.5}
                fill={textPrimary}
                fontSize="8.8"
                fontFamily="IBM Plex Mono, monospace"
                fontWeight="500"
              >
                {task.label}
              </text>
            </g>
          ))}

          {/* Report */}
          <rect x="286" y="48" width="78" height="44" rx="6" fill={cardFill} stroke="#4584B6" strokeWidth="1.5" />
          <rect x="296" y="56" width="22" height="3" rx="1.5" fill="#4584B6" />
          <text
            x="325"
            y="77"
            textAnchor="middle"
            fill={textPrimary}
            fontSize="11"
            fontFamily="Bricolage Grotesque, sans-serif"
            fontWeight="600"
          >
            Report
          </text>
        </svg>
      </div>
    );
  }

  if (id === 'ai-arena') {
    return (
      <div className="relative flex h-44 w-full items-center justify-center overflow-hidden border-b border-[#E4E6EA] bg-[#F7F8FA] tech-dot-bg px-4 dark:border-[#252D38] dark:bg-[#0D1218]">
        <svg
          viewBox="0 0 380 140"
          className="h-auto w-full max-w-[360px]"
          role="img"
          aria-label="AI Arena diagram illustrating concurrent requests from an Express and Gemini SDK backend to four side-by-side LLM evaluation panes."
        >
          {/* Top prompt bar */}
          <rect x="115" y="10" width="150" height="24" rx="5" fill={inkFill} />
          <text
            x="190"
            y="25.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="9"
            fontFamily="IBM Plex Mono, monospace"
            fontWeight="500"
          >
            Prompt · Express + Gemini SDK
          </text>

          {/* Fan-out lines */}
          <g stroke="#4584B6" strokeWidth="1.2" fill="none">
            <path d="M 190 34 L 190 48" />
            <path d="M 52 48 L 328 48" />
            <path d="M 52 48 L 52 60" />
            <path d="M 144 48 L 144 60" />
            <path d="M 236 48 L 236 60" />
            <path d="M 328 48 L 328 60" />
          </g>

          {/* 4 model panes */}
          {[
            { x: 14, label: 'Model 01', bar1: 42, bar2: 56, accent: '#FFDE57' },
            { x: 106, label: 'Model 02', bar1: 58, bar2: 40, accent: '#4584B6' },
            { x: 198, label: 'Model 03', bar1: 35, bar2: 52, accent: '#4584B6' },
            { x: 290, label: 'Model 04', bar1: 49, bar2: 45, accent: isDark ? '#A0AAB6' : '#646464' },
          ].map((pane) => (
            <g key={pane.label}>
              <rect
                x={pane.x}
                y="60"
                width="76"
                height="68"
                rx="6"
                fill={cardFill}
                stroke={mutedLine}
                strokeWidth="1.15"
              />
              <rect x={pane.x + 8} y="68" width="60" height="3" rx="1.5" fill={pane.accent} />
              <text
                x={pane.x + 8}
                y="84"
                fill={textPrimary}
                fontSize="8.8"
                fontFamily="IBM Plex Mono, monospace"
                fontWeight="600"
              >
                {pane.label}
              </text>
              {/* Response lines */}
              <rect x={pane.x + 8} y="92" width="58" height="4" rx="2" fill={barTrack} />
              <rect x={pane.x + 8} y="100" width="44" height="4" rx="2" fill={barTrack} />
              {/* Latency / throughput bars */}
              <rect x={pane.x + 8} y="112" width={pane.bar1} height="4" rx="2" fill="#4584B6" opacity="0.9" />
              <rect x={pane.x + 8} y="119" width={pane.bar2} height="3" rx="1.5" fill="#FFDE57" />
            </g>
          ))}
        </svg>
      </div>
    );
  }

  return (
    <div className="relative flex h-44 w-full items-center justify-center overflow-hidden border-b border-[#E4E6EA] bg-[#F7F8FA] tech-dot-bg px-4 dark:border-[#252D38] dark:bg-[#0D1218]">
      <svg
        viewBox="0 0 380 140"
        className="h-auto w-full max-w-[360px]"
        role="img"
        aria-label="RestroGenie pipeline diagram showing 17-column CSV validation flowing into 6 behavioral segments and Hinglish WhatsApp drafts."
      >
        {/* Connectors */}
        <g stroke="#4584B6" strokeWidth="1.35" fill="none">
          <path d="M 102 70 L 138 70" />
          <polygon points="133,66 139,70 133,74" fill="#4584B6" stroke="none" />
          <path d="M 232 70 L 268 70" />
          <polygon points="263,66 269,70 263,74" fill="#4584B6" stroke="none" />
        </g>

        {/* Stage 1: CSV Import */}
        <rect x="14" y="34" width="88" height="72" rx="6" fill={cardFill} stroke={mutedLine} strokeWidth="1.2" />
        <text
          x="58"
          y="53"
          textAnchor="middle"
          fill={textPrimary}
          fontSize="10"
          fontFamily="Bricolage Grotesque, sans-serif"
          fontWeight="600"
        >
          17-Col CSV
        </text>
        {[63, 73, 83, 93].map((rowY, i) => (
          <g key={rowY}>
            <rect x="24" y={rowY} width="44" height="4" rx="1.5" fill={i === 2 ? '#FFDE57' : barTrack} />
            <rect
              x="72"
              y={rowY}
              width="20"
              height="4"
              rx="1.5"
              fill={i === 2 ? (isDark ? '#F0F3F7' : '#14171A') : mutedLine}
            />
          </g>
        ))}

        {/* Stage 2: 6 Segments */}
        <rect x="139" y="34" width="93" height="72" rx="6" fill={inkFill} />
        <text
          x="185.5"
          y="52"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="10"
          fontFamily="Bricolage Grotesque, sans-serif"
          fontWeight="600"
        >
          6 Segments
        </text>
        <g>
          {[0, 1, 2].map((col) =>
            [0, 1].map((row) => (
              <rect
                key={`${col}-${row}`}
                x={152 + col * 24}
                y={62 + row * 17}
                width="19"
                height="12"
                rx="2.5"
                fill={(col + row) % 2 === 0 ? '#FFDE57' : isDark ? '#0B0F14' : '#4584B6'}
              />
            ))
          )}
        </g>

        {/* Stage 3: Draft Output */}
        <rect x="269" y="34" width="97" height="72" rx="6" fill={cardFill} stroke="#4584B6" strokeWidth="1.4" />
        <rect x="279" y="45" width="24" height="3" rx="1.5" fill="#FFDE57" />
        <text
          x="279"
          y="61"
          fill={textPrimary}
          fontSize="9.5"
          fontFamily="Bricolage Grotesque, sans-serif"
          fontWeight="600"
        >
          Hinglish Draft
        </text>
        <rect x="279" y="70" width="76" height="4" rx="2" fill={barTrack} />
        <rect x="279" y="79" width="62" height="4" rx="2" fill={barTrack} />
        <rect x="279" y="88" width="48" height="4" rx="2" fill="#4584B6" opacity="0.8" />
      </svg>
    </div>
  );
}
