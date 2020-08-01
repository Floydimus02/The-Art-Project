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
    <Page title="Lets's TAP it - Backstage">
      <StyledEventsContainer>
        <Hero />
        <SectionList />
      </StyledEventsContainer>
    </Page>
  );
};
