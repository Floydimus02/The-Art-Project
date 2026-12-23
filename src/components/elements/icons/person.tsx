// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2020 to 2026 iamsuneeth, Suvam Singh and Floydimus. Credit term: see NOTICE.md
// Icon shape from Bootstrap Icons. Copyright (c) 2019 The Bootstrap Authors. MIT, see LICENSES/MIT.txt

import React from "react";
import { Svg, SvgProps } from "../svg/svg";
import { Icon } from "./icon";

export const PersonIcon = (props: SvgProps) => (
  <Icon>
    <Svg {...props}>
      <path
        fillRule="evenodd"
        d="M3 14s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1H3zm5-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"
      />
    </Svg>
  </Icon>
);
