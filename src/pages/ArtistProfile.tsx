// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2020 to 2026 iamsuneeth, Suvam Singh and Floydimus. Credit term: see NOTICE.md

import React, { useEffect } from "react";
import useSWR from "swr";
import { useParams, useHistory } from "react-router-dom";
import styled from "@emotion/styled";
import { ArtistDetails } from "../components/artists/ArtistDetails";
import { Page } from "../components/common/Page";

const StyledArtistContainer = styled.div`
  max-width: 1280px;
  margin: auto;
  padding: 0 1rem;
  transition: 0.4s all ease;
`;

export default () => {
  const { userName } = useParams();
  const history = useHistory();
  const { data, error } = useSWR(`artists/${userName}.json`);

  useEffect(() => {
    if (error) {
      if (error.response.status === 404) {
        history.replace("/404");
      }
    }
  }, [error, history]);

  return (
    <Page title={`${userName}`}>
      <StyledArtistContainer>
        {data && <ArtistDetails artist={data} />}
      </StyledArtistContainer>
    </Page>
  );
};
