import React from "react";
/** @jsx jsx */
import { jsx } from "@emotion/core";

export interface SvgProps extends React.SVGProps<SVGSVGElement> {
  size?: number;
}

export const Svg = ({ size = 20, ...props }: SvgProps) => (
  <svg
    height={size}
    width={size}
    viewBox="0 0 20 20"
    aria-hidden="true"
    focusable="false"
    css={{
      display: "inline-block",
      fill: "currentColor",
      lineHeight: 1,
      stroke: "currentColor",
      strokeWidth: 0,
    }}
    {...props}
  />
);
