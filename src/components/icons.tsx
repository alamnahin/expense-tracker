import type { SVGProps } from "react";

export function BizViewLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      {...props}
    >
      <path
        fill="currentColor"
        d="M12 2L2 7v10l10 5l10-5V7L12 2zm0 2.24L19.5 8.5v3.65l-7.5 3.75l-7.5-3.75V8.5L12 4.24zM4.5 9.8l7.5 3.75l7.5-3.75L12 6.05L4.5 9.8z"
      />
    </svg>
  );
}
