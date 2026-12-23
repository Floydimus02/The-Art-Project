// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2020 to 2026 iamsuneeth, Suvam Singh and Floydimus. Credit term: see NOTICE.md

import React from "react";
import styled from "@emotion/styled";
import { Hero } from "../components/artists/Hero";
import { ArtistList } from "../components/artists/ArtistList";
import useSWR from "swr";
import { Page } from "../components/common/Page";

const StyledArtistsContainer = styled.div`
  max-width: 1280px;
  margin: auto;
  padding: 0 1rem;
  transition: 0.4s all ease;
`;

export default () => {
  const { data } = useSWR("artists.json");

  return (
    <Page title="Artists">
      <StyledArtistsContainer>
        <Hero />
        <ArtistList artists={data?.artists ?? []} />
      </StyledArtistsContainer>
    </Page>
  );
};
