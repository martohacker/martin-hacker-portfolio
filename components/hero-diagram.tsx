export function HeroDiagram() {
  return (
    <div
      className="mh-diagram relative mx-auto w-full max-w-md overflow-hidden rounded-2xl border border-border bg-surface p-4 sm:max-w-none sm:p-7 lg:p-8"
      aria-hidden
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_20%,color-mix(in_oklab,var(--accent)_14%,transparent),transparent_55%)]" />
      <p className="relative mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-muted sm:mb-6 sm:text-[11px] sm:tracking-[0.18em]">
        frontend · backend · data · ai
      </p>
      <svg
        viewBox="0 0 360 260"
        className="relative h-auto w-full text-fg"
        focusable="false"
      >
        <g className="mh-node mh-node-a">
          <rect
            x="18"
            y="14"
            width="108"
            height="48"
            rx="10"
            fill="var(--surface)"
            stroke="currentColor"
            strokeOpacity="0.28"
          />
          <text
            x="72"
            y="43"
            textAnchor="middle"
            fill="currentColor"
            fontSize="12"
            fontFamily="var(--font-geist-sans)"
          >
            Frontend
          </text>
        </g>

        <g className="mh-node mh-node-b">
          <rect
            x="234"
            y="14"
            width="108"
            height="48"
            rx="10"
            fill="var(--surface)"
            stroke="currentColor"
            strokeOpacity="0.28"
          />
          <text
            x="288"
            y="43"
            textAnchor="middle"
            fill="currentColor"
            fontSize="12"
            fontFamily="var(--font-geist-sans)"
          >
            Backend
          </text>
        </g>

        <g className="mh-node mh-node-c">
          <rect
            x="18"
            y="104"
            width="108"
            height="48"
            rx="10"
            fill="var(--surface)"
            stroke="currentColor"
            strokeOpacity="0.28"
          />
          <text
            x="72"
            y="133"
            textAnchor="middle"
            fill="currentColor"
            fontSize="12"
            fontFamily="var(--font-geist-sans)"
          >
            Data
          </text>
        </g>

        <g className="mh-node mh-node-d">
          <rect
            x="234"
            y="104"
            width="108"
            height="48"
            rx="10"
            fill="var(--surface)"
            stroke="currentColor"
            strokeOpacity="0.28"
          />
          <text
            x="288"
            y="133"
            textAnchor="middle"
            fill="currentColor"
            fontSize="12"
            fontFamily="var(--font-geist-sans)"
          >
            Integrations
          </text>
        </g>

        <g className="mh-node mh-node-e">
          <rect
            x="108"
            y="192"
            width="144"
            height="48"
            rx="10"
            fill="color-mix(in oklab, var(--accent) 12%, var(--surface))"
            stroke="var(--accent)"
            strokeWidth="1.4"
          />
          <text
            x="180"
            y="221"
            textAnchor="middle"
            fill="var(--accent)"
            fontSize="12"
            fontFamily="var(--font-geist-sans)"
            fontWeight="500"
          >
            Applied AI
          </text>
        </g>

        <path
          className="mh-diagram-line"
          d="M126 38 H234"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <path
          className="mh-diagram-line mh-diagram-line-muted"
          d="M72 62 V104"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.32"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          className="mh-diagram-line mh-diagram-line-muted"
          d="M288 62 V104"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.32"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          className="mh-diagram-line mh-diagram-line-muted"
          d="M126 128 H234"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.28"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          className="mh-diagram-line"
          d="M72 152 V216 H108"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          className="mh-diagram-line"
          d="M288 152 V216 H252"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <circle
          className="mh-pulse"
          cx="180"
          cy="38"
          r="2.5"
          fill="var(--accent)"
        />
      </svg>
    </div>
  );
}
