// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2020 to 2026 iamsuneeth, Suvam Singh and Floydimus. Credit term: see NOTICE.md

import React from "react";
import styled from "@emotion/styled";
import { Hero } from "../components/backstage/Hero";
import { SectionList } from "../components/backstage/SectionList";
import { Page } from "../components/common/Page";

const StyledEventsContainer = styled.div`
  max-width: 1280px;
  margin: auto;
  padding: 0 1rem;
  transition: 0.4s all ease;
`;

export default () => {
  return (
    <Page title="Backstage">
      <StyledEventsContainer>
        <Hero />
        <SectionList />
      </StyledEventsContainer>
    </Page>
  );
};
