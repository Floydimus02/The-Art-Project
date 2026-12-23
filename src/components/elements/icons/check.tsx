// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2020 to 2026 iamsuneeth, Suvam Singh and Floydimus. Credit term: see NOTICE.md
// Icon shape from Bootstrap Icons. Copyright (c) 2019 The Bootstrap Authors. MIT, see LICENSES/MIT.txt

import React from "react";
import { Svg, SvgProps } from "../svg/svg";
import { Icon } from "./icon";

export const CheckIcon = (props: SvgProps) => (
  <Icon>
    <Svg {...props}>
      <path
        fillRule="evenodd"
        d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z"
      />
    </Svg>
  </Icon>
);
