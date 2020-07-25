import React from "react";
import styled from "@emotion/styled";
import { PersonIcon } from "../elements/icons/person";
import { CheckIcon } from "../elements/icons/check";
import { Link } from "react-router-dom";

const StyledGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-gap: 1em;

  @media screen and (min-width: 769px) {
    grid-template-columns: 1fr 1fr 1fr 1fr 1fr 1fr;
  }
`;

const StyledCell = styled.div``;

const ProfileWrapper = styled.div`
  border: 2px solid #333;
  border-radius: 50%;
  padding: 1em;
  margin-bottom: 1em;
  position: relative;
  transition: all 0.5s ease;
`;

const StyledCheckIcon = styled(CheckIcon)`
  position: absolute;
  bottom: 20px;
  color: #ff6584;
  background: white;
`;

const StyledRouterLink = styled(Link)`
  text-decoration: none;
  font-weight: bold;
  color: #ff6584;
  display: flex;
  flex-flow: column;
  align-items: center;
  transition: box-shadow 0.5s ease;
  border-radius: 3px;
  > * {
    transition: transform 0.5s ease;
  }

  &:hover {
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.09), 0 1px 2px rgba(0, 0, 0, 0.14);
    > div {
      transform: scale(0.8);
    }
    > div {
      margin-bottom: 0.5em;
    }
  }
`;

export interface ArtistListProps {
  artists: any[];
}
export const ArtistList = ({ artists }: ArtistListProps) => {
  return (
    <StyledGrid>
      {artists.map((artist) => (
        <StyledCell>
          <StyledRouterLink to={`/artists/${artist.userName}`}>
            <ProfileWrapper>
              <PersonIcon size="5em" color="#333" />
              {artist.verified && <StyledCheckIcon />}
            </ProfileWrapper>

            <label>{artist.userName}</label>
          </StyledRouterLink>
        </StyledCell>
      ))}
    </StyledGrid>
  );
};
