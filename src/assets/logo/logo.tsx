// React Imports
import type { SVGAttributes } from "react";

// Quadra shadcn's logo, drawn as if still on the artboard: the Q three quarters
// inked over its construction circle, and the name on its type guides.
const ink = "fill-[#030712] dark:fill-[#dce0e5]";
const inkStroke = "stroke-[#030712] dark:stroke-[#dce0e5]";
const guide = "fill-none stroke-[#2563eb] dark:stroke-[#74ade8]";
const guideFill = "fill-[#2563eb] dark:fill-[#74ade8]";
const anchor = "fill-white stroke-[#2563eb] dark:fill-[#0f1114] dark:stroke-[#74ade8]";

const Logo = (props: SVGAttributes<SVGElement>) => {
  return (
    <svg
      width="200"
      height="40"
      viewBox="0 0 240 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Quadra shadcn"
      {...props}
    >
      {/* The mark */}
      <svg x="0" y="0" width="48" height="48" viewBox="8 8 104 104">
        <path d="M12 60H108M60 12V108" className={guide} strokeWidth="1.25" strokeDasharray="4 3" />
        <circle cx="60" cy="60" r="34" className={guide} strokeWidth="1.25" strokeDasharray="4 3" />
        <path d="M60 26A34 34 0 1 1 26 60M71 71L92 92" className={inkStroke} strokeWidth="10" strokeLinecap="round" />
        <path d="M40 26H80" className={guide} strokeWidth="1.25" />
        <circle cx="40" cy="26" r="2.5" className={guideFill} />
        <circle cx="80" cy="26" r="2.5" className={guideFill} />
        <rect x="22.5" y="56.5" width="7" height="7" className={anchor} strokeWidth="1.25" />
        <rect x="90.5" y="56.5" width="7" height="7" className={anchor} strokeWidth="1.25" />
        <rect x="56.5" y="90.5" width="7" height="7" className={anchor} strokeWidth="1.25" />
        <rect x="56.5" y="22.5" width="7" height="7" className={guideFill} />
      </svg>

      {/* The name on its cap, x-height and baseline guides */}
      <path d="M56 16.5H240M56 22.5H240M56 34.5H240" className={guide} strokeWidth=".6" strokeDasharray="3 2" />
      <g style={{ fontSize: 24 }} className={ink}>
        <text x="58" y="34" textLength="84" lengthAdjust="spacingAndGlyphs" fontWeight="700">Quadra</text>
        <text x="152" y="34" textLength="76" lengthAdjust="spacingAndGlyphs" fontWeight="400">shadcn</text>
      </g>
      <text x="143" y="34" style={{ fontSize: 24 }} className={guideFill} fontWeight="300">/</text>
      {/* The selection under "shadcn" and the text cursor after it */}
      <path d="M152 40H228M234 12V40" className={guide} strokeWidth=".75" />
      <rect x="150.5" y="38.5" width="3" height="3" className={anchor} strokeWidth=".75" />
      <rect x="226.5" y="38.5" width="3" height="3" className={guideFill} />
    </svg>
  );
};

export default Logo;
