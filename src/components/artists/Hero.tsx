// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2020 to 2026 iamsuneeth, Suvam Singh and Floydimus. Credit term: see NOTICE.md

import React from "react";
import styled from "@emotion/styled";

const StyledHeading = styled.h2`
  text-align: center;
  margin-bottom: 2rem;
`;

export interface HeroProps {}
export const Hero = (props: HeroProps) => {
  return (
    <div data-testid="hero">
      <StyledHeading>One link to rule them all</StyledHeading>
    </div>
  );
};
