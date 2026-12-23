// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2020 to 2026 iamsuneeth, Suvam Singh and Floydimus. Credit term: see NOTICE.md
// Icon shape from Bootstrap Icons. Copyright (c) 2019 The Bootstrap Authors. MIT, see LICENSES/MIT.txt

import React from "react";
import { Svg, SvgProps } from "../svg/svg";
import { Icon } from "./icon";

export const MapIcon = (props: SvgProps) => (
  <Icon>
    <Svg {...props}>
      <path
        fillRule="evenodd"
        d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10zm0-7a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"
      />
    </Svg>
  </Icon>
);
