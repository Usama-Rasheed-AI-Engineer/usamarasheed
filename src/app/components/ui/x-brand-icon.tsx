import * as React from "react";

// Official X (Twitter) logo SVG
export function XBrandIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="18 18 84 84"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 64}
      height={props.height || 64}
      style={{ display: 'block', ...props.style }}
      {...props}
    >
      <rect x="18" y="18" width="84" height="84" rx="16" fill="currentColor" fillOpacity="0" />
      <path
        d="M86.4 30H99L75.6 58.08L102 90H81.84L64.56 69.12L44.64 90H32L56.16 60.96L30 30H50.64L66.24 49.44L86.4 30ZM82.56 84H88.32L52.32 36H46.08L82.56 84Z"
        fill="currentColor"
      />
    </svg>
  );
}
