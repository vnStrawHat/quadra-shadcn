import type { SVGProps } from "react";
import { cn } from "@/lib/utils";
import "@/components/quadra-shadcn/animated-beam/animated-beam-03.css";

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

const GithubIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 16 16" fill="currentColor" {...props}>
    <path d="M8 0.000502537C3.5805 0.000502537 0 3.584 0 8.0005C0 11.537 2.292 14.5345 5.4685 15.592C5.87 15.6675 6.015 15.42 6.015 15.206C6.015 15.016 6.0105 14.5135 6.0075 13.8465C3.781 14.3285 3.312 12.771 3.312 12.771C2.9475 11.849 2.4215 11.6015 2.4215 11.6015C1.6975 11.107 2.479 11.1175 2.479 11.1175C3.281 11.172 3.703 11.94 3.703 11.94C4.4165 13.164 5.575 12.81 6.0335 12.604C6.1035 12.0885 6.312 11.734 6.539 11.5365C4.763 11.336 2.8955 10.6485 2.8955 7.583C2.8955 6.7075 3.2055 5.9945 3.718 5.4345C3.6295 5.234 3.3585 4.419 3.7885 3.317C3.7885 3.317 4.458 3.1035 5.9885 4.1375C6.64041 3.95998 7.31285 3.86903 7.9885 3.867C8.6685 3.8715 9.348 3.9605 9.9885 4.1375C11.51 3.1035 12.179 3.317 12.179 3.317C12.6085 4.419 12.3375 5.2335 12.2595 5.4345C12.767 5.9945 13.077 6.708 13.077 7.583C13.077 10.6555 11.207 11.333 9.429 11.5285C9.707 11.768 9.9675 12.2605 9.9675 13.008C9.9675 14.078 9.9575 14.94 9.9575 15.2005C9.9575 15.4085 10.0975 15.6585 10.5095 15.578C13.7095 14.5315 15.999 11.5315 15.999 8C15.999 3.5835 12.4185 2.54313e-06 7.999 2.54313e-06L8 0.000502537Z" />
  </svg>
);

const SlackIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 12 12" fill="none" {...props}>
    <path
      d="M2.524 7.562a1.257 1.257 0 1 1-1.257-1.257h1.257v1.257ZM3.152 7.562a1.257 1.257 0 1 1 2.514.005v3.144a1.257 1.257 0 1 1-2.514 0V7.562Z"
      fill="#E01E5A"
    />
    <path
      d="M4.41 2.514a1.257 1.257 0 1 1 1.257-1.257v1.257H4.41ZM4.41 3.152a1.257 1.257 0 1 1-.005 2.514H1.257a1.257 1.257 0 1 1 0-2.514H4.41Z"
      fill="#36C5F0"
    />
    <path
      d="M9.448 4.41a1.257 1.257 0 1 1 1.257 1.257H9.448V4.41ZM8.819 4.41a1.257 1.257 0 1 1-1.257 1.257V2.514a1.257 1.257 0 1 1 2.514 0V4.41Z"
      fill="#2EB67D"
    />
    <path
      d="M7.562 9.448a1.257 1.257 0 1 1 1.257 1.257 1.257 1.257 0 0 1-1.257-1.257V9.448ZM7.562 8.819a1.257 1.257 0 1 1 0-2.514h3.152a1.257 1.257 0 1 1 0 2.514H7.562Z"
      fill="#ECB22E"
    />
  </svg>
);

const NotionIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 12 12" fill="none" {...props}>
    <path
      d="M.98.518 7.62.028c.815-.07 1.024-.023 1.537.35l2.119 1.492c.35.258.467.326.467.607v8.19c0 .513-.188.817-.84.862l-7.71.466c-.49.024-.722-.046-.98-.372L.652 9.593c-.28-.373-.394-.654-.394-.98V1.334c0-.42.185-.769.722-.816Z"
      fill="#fff"
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M7.62.028.98.518c-.537.047-.722.396-.722.816v7.28c0 .325.118.606.394.979l1.56 2.03c.257.325.492.396.981.372l7.711-.466c.652-.047.84-.35.84-.863V2.477c0-.265-.106-.343-.413-.567L9.16.377C8.644.005 8.435-.042 7.62.028ZM3.368 2.344c-.63.042-.774.052-1.13-.24L1.33 1.382c-.092-.096-.047-.213.187-.237l6.382-.464c.537-.047.816.14 1.025.303l1.095.792c.047.024.164.164.023.164l-6.59.396-.082.008ZM2.634 10.596V3.644c0-.305.093-.443.372-.466l7.57-.443c.259-.024.373.14.373.443v6.905c0 .305-.047.56-.466.584l-7.245.42c-.42.023-.605-.117-.605-.49ZM9.785 4.017c.047.21 0 .42-.21.443l-.35.07v5.134c-.302.163-.581.255-.815.255-.373 0-.467-.117-.746-.466L5.38 5.86v3.475l.723.164s0 .42-.584.42l-1.607.093c-.047-.093 0-.325.163-.373l.42-.117V4.926l-.583-.047c-.047-.211.07-.514.396-.537l1.724-.117 2.376 3.64V4.647l-.605-.07c-.047-.258.14-.443.373-.466l1.608-.094Z"
      fill="#030712"
    />
  </svg>
);

const LinearIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 12 12" fill="none" {...props}>
    <path d="M0 0h12v12H0V0Z" fill="#5E6AD2" />
    <path
      d="M8.727 3.264v.002c.01.017.006.727.006.825l.002 3.494c-.086.005-.34.065-.434.085l-.94.199-2.693.571-.926.196a5.907 5.907 0 0 1-.454.061l-.007-.001c-.017-.038 0-3.92-.001-4.301.151-.017.448-.09.605-.124l1.213-.26 2.383-.51c.42-.09.85-.177 1.246-.237Z"
      fill="#FEFEFE"
    />
  </svg>
);

const VercelIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 2.5 23 21.5H1L12 2.5Z" />
  </svg>
);

const FigmaIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 38 57" {...props}>
    <path d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z" fill="#1ABCFE" />
    <path d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z" fill="#0ACF83" />
    <path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" fill="#FF7262" />
    <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" fill="#F24E1E" />
    <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" fill="#A259FF" />
  </svg>
);

// Spokes are drawn in a 300 x 300 viewBox with the hub at (150, 150)
const CENTER = 150;
const RADIUS = 110;
// One beam per second, so each beam lands on the hub as the ring pulses
const STAGGER = 1;

const spokes = [
  { label: "GitHub", icon: GithubIcon, iconClass: "size-5 text-foreground", beamClass: "stroke-sky-400" },
  { label: "Slack", icon: SlackIcon, iconClass: "size-5", beamClass: "stroke-teal-400" },
  { label: "Notion", icon: NotionIcon, iconClass: "size-5", beamClass: "stroke-amber-300" },
  { label: "Linear", icon: LinearIcon, iconClass: "size-5 rounded-sm", beamClass: "stroke-blue-500" },
  { label: "Vercel", icon: VercelIcon, iconClass: "size-5 text-foreground", beamClass: "stroke-orange-400" },
  { label: "Figma", icon: FigmaIcon, iconClass: "h-5 w-3.5", beamClass: "stroke-teal-400" },
].map((spoke, index, list) => {
  // Start at the top and go clockwise
  const angle = (index / list.length) * Math.PI * 2 - Math.PI / 2;
  const x = CENTER + RADIUS * Math.cos(angle);
  const y = CENTER + RADIUS * Math.sin(angle);
  return { ...spoke, x, y, path: `M${x.toFixed(2)} ${y.toFixed(2)} L${CENTER} ${CENTER}` };
});

const AnimatedBeamHubAndSpoke = () => {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-sm">
      {/* Orbit ring and spokes with travelling light pulses */}
      <svg
        aria-hidden="true"
        viewBox="0 0 300 300"
        fill="none"
        className="absolute inset-0 size-full"
      >
        <circle
          cx={CENTER}
          cy={CENTER}
          r={RADIUS}
          strokeWidth={1}
          strokeDasharray="4 4"
          vectorEffect="non-scaling-stroke"
          className="stroke-border"
        />
        {spokes.map((spoke, index) => (
          <g key={spoke.label}>
            <path
              d={spoke.path}
              pathLength={100}
              strokeWidth={1.5}
              vectorEffect="non-scaling-stroke"
              className="stroke-border"
            />
            <path
              d={spoke.path}
              pathLength={100}
              strokeWidth={2}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              className={cn("animated-beam-03-pulse", spoke.beamClass)}
              style={{ animationDelay: `${index * STAGGER}s` }}
            />
          </g>
        ))}
      </svg>

      {/* Hub */}
      <div className="absolute top-1/2 left-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background">
        <span
          aria-hidden="true"
          className="animated-beam-03-hub-ring absolute inset-0 rounded-full border border-foreground/20"
        />
        <QuadraIcon aria-hidden="true" className="size-9" />
        <span className="sr-only">Quadra shadcn</span>
      </div>

      {/* Integrations around the hub */}
      {spokes.map((spoke) => {
        const Icon = spoke.icon;
        return (
          <div
            key={spoke.label}
            className="absolute flex size-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background"
            style={{ left: `${(spoke.x / 300) * 100}%`, top: `${(spoke.y / 300) * 100}%` }}
          >
            <Icon aria-hidden="true" className={spoke.iconClass} />
            <span className="sr-only">{spoke.label}</span>
          </div>
        );
      })}
    </div>
  );
};

export default AnimatedBeamHubAndSpoke;
