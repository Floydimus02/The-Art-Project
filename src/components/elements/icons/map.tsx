import React from "react";
import { Svg, SvgProps } from "../svg/svg";
import { Icon } from "./icon";

export const MapIcon = (props: SvgProps) => (
  <Icon>
    <Svg {...props}>
      <path
        fill-rule="evenodd"
        d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10zm0-7a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"
      />
    </Svg>
  </Icon>
);
