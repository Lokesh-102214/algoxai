import type { SVGProps } from "react";

export default function BrandMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="29"
      height="32"
      viewBox="0 0 29 32"
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M14.5 2 27 24H2L14.5 2Z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path d="m8 13 13 0-6.5 12L8 13Z" fill="currentColor" />
      <path d="M2 30h25" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}
