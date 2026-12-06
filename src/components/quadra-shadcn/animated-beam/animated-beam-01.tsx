import type { SVGProps } from "react";
import { Server } from "lucide-react";
import { cn } from "@/lib/utils";
import "@/components/quadra-shadcn/animated-beam/animated-beam-01.css";

const QuadraIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="8 8 104 104" fill="none" {...props}>
    <g className="stroke-primary" strokeWidth="1.25">
      <path d="M12 60H108M60 12V108" strokeDasharray="4 3" />
      <circle cx="60" cy="60" r="34" strokeDasharray="4 3" />
      <path d="M40 26H80" />
    </g>
    <path d="M60 26A34 34 0 1 1 26 60M71 71L92 92" className="stroke-foreground" strokeWidth="10" strokeLinecap="round" />
    <g className="fill-background stroke-primary" strokeWidth="1.25">
      <rect x="22.5" y="56.5" width="7" height="7" />
      <rect x="90.5" y="56.5" width="7" height="7" />
      <rect x="56.5" y="90.5" width="7" height="7" />
    </g>
    <rect x="56.5" y="22.5" width="7" height="7" className="fill-primary" />
  </svg>
);

const LovableIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" {...props}>
    <defs>
      <radialGradient
        id="animated-beam-01-lovable"
        cx="0"
        cy="0"
        r="1"
        gradientUnits="userSpaceOnUse"
        gradientTransform="matrix(-1 22.49999 -30.45394 -1.3535 14 3)"
      >
        <stop offset=".25" stopColor="#FE7B02" />
        <stop offset=".433" stopColor="#FE4230" />
        <stop offset=".548" stopColor="#FE529A" />
        <stop offset=".654" stopColor="#DD67EE" />
        <stop offset=".95" stopColor="#4B73FF" />
      </radialGradient>
    </defs>
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M7.082 0c3.91 0 7.081 3.179 7.081 7.1v2.7h2.357c3.91 0 7.082 3.178 7.082 7.1 0 3.923-3.17 7.1-7.082 7.1H0V7.1C0 3.18 3.17 0 7.082 0z"
      fill="url(#animated-beam-01-lovable)"
    />
  </svg>
);

const V0Icon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M14.252 8.25h5.624c.088 0 .176.006.26.018l-5.87 5.87a1.889 1.889 0 01-.019-.265V8.25h-2.25v5.623a4.124 4.124 0 004.125 4.125h5.624v-2.25h-5.624c-.09 0-.179-.006-.265-.018l5.874-5.875a1.9 1.9 0 01.02.27v5.623H24v-5.624A4.124 4.124 0 0019.876 6h-5.624v2.25zM0 7.5v.006l7.686 9.788c.924 1.176 2.813.523 2.813-.973V7.5H8.25v6.87L2.856 7.5H0z"
    />
  </svg>
);

const BoltIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 160 160" fill="currentColor" {...props}>
    <path
      fillRule="evenodd"
      d="M87.3,123.63c-8.2,0-16.26-2.98-20.88-9.4l-1.63,7.56-30.11,16,3.25-16L59.85,22.35h26.85l-7.76,35.05c6.26-6.86,12.08-9.4,19.54-9.4,16.11,0,26.85,10.59,26.85,29.98s-12.38,45.64-38.04,45.64ZM97.59,83.66c0,9.25-6.56,16.26-15.06,16.26-4.77,0-9.1-1.79-11.93-4.92l4.18-18.35c3.13-3.13,6.71-4.92,10.89-4.92,6.41,0,11.93,4.77,11.93,11.93Z"
    />
  </svg>
);

// Paths are drawn in a 300 x 300 viewBox: source at (150, 50), hub at (150, 150), targets at y 250
const SOURCE_PATH = "M150 50 V150";

const targets = [
  {
    label: "Lovable",
    icon: LovableIcon,
    path: "M150 150 V180 Q150 210 120 210 H80 Q50 210 50 240 V250",
    position: "left-1/6",
    iconClass: "bg-orange-400/15",
    beamClass: "stroke-orange-400",
  },
  {
    label: "v0",
    icon: V0Icon,
    path: "M150 150 V250",
    position: "left-1/2",
    iconClass: "bg-teal-400/15 text-foreground",
    beamClass: "stroke-teal-400",
  },
  {
    label: "Bolt",
    icon: BoltIcon,
    path: "M150 150 V180 Q150 210 180 210 H220 Q250 210 250 240 V250",
    position: "left-5/6",
    iconClass: "bg-sky-400/15 text-foreground",
    beamClass: "stroke-sky-400",
  },
];

const AnimatedBeamDataFlow = () => {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-sm">
      {/* Connection lines with travelling light pulses */}
      <svg
        aria-hidden="true"
        viewBox="0 0 300 300"
        fill="none"
        className="absolute inset-0 size-full"
      >
        <path
          d={SOURCE_PATH}
          pathLength={100}
          strokeWidth={1.5}
          vectorEffect="non-scaling-stroke"
          className="stroke-border"
        />
        <path
          d={SOURCE_PATH}
          pathLength={100}
          strokeWidth={2}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          className="beam-pulse beam-pulse-source stroke-blue-500"
        />
        {targets.map((target) => (
          <g key={target.label}>
            <path
              d={target.path}
              pathLength={100}
              strokeWidth={1.5}
              vectorEffect="non-scaling-stroke"
              className="stroke-border"
            />
            <path
              d={target.path}
              pathLength={100}
              strokeWidth={2}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              className={cn(
                "beam-pulse beam-pulse-target",
                target.beamClass
              )}
            />
          </g>
        ))}
      </svg>

      {/* MCP server */}
      <div className="absolute top-1/6 left-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-3 rounded-2xl border border-border bg-background p-2 pe-5">
        <span className="flex size-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-500">
          <Server className="size-5" />
        </span>
        <span className="flex flex-col">
          <span className="text-sm font-semibold whitespace-nowrap text-foreground">
            MCP Server
          </span>
          <span className="text-xs whitespace-nowrap text-muted-foreground">
            Quadra shadcn
          </span>
        </span>
      </div>

      {/* Hub */}
      <div className="absolute top-1/2 left-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background">
        <QuadraIcon className="size-8" />
      </div>

      {/* Targets */}
      {targets.map((target) => {
        const Icon = target.icon;
        return (
          <div
            key={target.label}
            className={cn(
              "absolute top-5/6 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full border border-border bg-background py-1.5 ps-1.5 pe-3",
              target.position
            )}
          >
            <span
              className={cn(
                "flex size-7 items-center justify-center rounded-full",
                target.iconClass
              )}
            >
              <Icon aria-hidden="true" className="size-4" />
            </span>
            <span className="text-sm font-medium text-foreground">
              {target.label}
            </span>
          </div>
        );
      })}
    </div>
  );
};

export default AnimatedBeamDataFlow;
