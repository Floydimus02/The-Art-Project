import React from "react";
import styled from "@emotion/styled";
import { Hero } from "../components/artists/Hero";
import { ArtistList } from "../components/artists/ArtistList";
import useSWR from "swr";

const StyledArtistsContainer = styled.div`
  max-width: 1280px;
  margin: auto;
  padding: 0 1rem;
  transition: 0.4s all ease;
`;

export default () => {
  const { data, error } = useSWR("artists.json");

  return (
    <StyledArtistsContainer>
      <Hero />
      <ArtistList artists={data?.artists ?? []} />
    </StyledArtistsContainer>
  );
};
