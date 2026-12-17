import type { SVGProps } from "react";

export default function BrandMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="29"
      height="29"
      viewBox="70 5 360 360"
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <defs>
        <linearGradient
          id="brandFadeGrad"
          x1="242"
          y1="125"
          x2="155"
          y2="105"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#60A5FA" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#DBEAFE" stopOpacity="0.0" />
        </linearGradient>
        <g id="brandBlade">
          <polygon
            points="183,83 242,108 175,123 116,98"
            fill="url(#brandFadeGrad)"
          />
          <path
            d="M 183,58 L 288,88 L 242,155 C 244,132 215,122 195,144 C 204,122 224,116 242,122 L 242,108 L 183,83 Z"
            fill="#3B82F6"
          />
        </g>
      </defs>
      <g>
        <use href="#brandBlade" />
        <use href="#brandBlade" transform="rotate(72, 250, 185)" />
        <use href="#brandBlade" transform="rotate(144, 250, 185)" />
        <use href="#brandBlade" transform="rotate(216, 250, 185)" />
        <use href="#brandBlade" transform="rotate(288, 250, 185)" />
      </g>
    </svg>
  );
}
