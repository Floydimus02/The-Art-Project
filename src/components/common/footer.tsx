// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2020 to 2026 iamsuneeth, Suvam Singh and Floydimus. Credit term: see NOTICE.md

import React from "react";
import styled from "@emotion/styled";
import { Link } from "../elements/text/Link";
import { CREDITS } from "../../constants/constants";

const StyledFooter = styled.footer`
  box-sizing: border-box;
  max-width: 1280px;
  margin: 0 auto;
  padding: 1.5rem 1rem;
  text-align: center;
  font-size: 0.8rem;
  line-height: 1.8;
`;

// Credit line: the legal notice that NOTICE.md asks every copy to keep
export const Footer = () => (
  <StyledFooter>
    The Art Project by <Link href={CREDITS.iamsuneeth}>iamsuneeth</Link>,{" "}
    <Link href={CREDITS.suvam}>Suvam Singh</Link> and{" "}
    <Link href={CREDITS.floydimus}>Floydimus</Link> ·{" "}
    <Link href={CREDITS.source}>Source</Link> ·{" "}
    <Link href={CREDITS.licence}>AGPL-3.0</Link> · No&nbsp;warranty
  </StyledFooter>
);
