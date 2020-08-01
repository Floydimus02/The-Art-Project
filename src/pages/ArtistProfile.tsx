import React from "react";
import useSWR from "swr";
import { useParams } from "react-router-dom";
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
  const { data } = useSWR(`artists/${userName}.json`);
  return (
    <Page title={`Lets's TAP it - ${userName}`}>
      <StyledArtistContainer>
        {data && <ArtistDetails artist={data} />}
      </StyledArtistContainer>
    </Page>
  );
};
