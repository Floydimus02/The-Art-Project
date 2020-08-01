import React from "react";
import styled from "@emotion/styled";
import { ArtistPicture } from "./ArtistPicture";
import { Link } from "react-router-dom";

const StyledGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-gap: 1em;
  @media screen and (min-width: 769px) {
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  }
`;

const StyledRouterLink = styled(Link)`
  text-decoration: none;
  font-weight: bold;
  color: #888;
`;

export interface ArtistListProps {
  artists: any[];
}
export const ArtistList = ({ artists }: ArtistListProps) => {
  return (
    <StyledGrid>
      {artists.map((artist) => (
        <StyledRouterLink
          to={`/artists/${artist.userName}`}
          key={artist.userName}
        >
          <ArtistPicture artist={artist} key={artist.userName} />
        </StyledRouterLink>
      ))}
    </StyledGrid>
  );
};
