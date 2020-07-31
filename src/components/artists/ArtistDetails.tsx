import React from "react";
import styled from "@emotion/styled";
import { ArtistPicture } from "./ArtistPicture";
import { EventResults } from "../events/event-results";
import { Details } from "./Details";
import { Social } from "./Social";

const Flex = styled.div`
  display: flex;
  @media screen and (max-width: 1279px) {
    margin: 0 20px;
  }
  @media screen and (max-width: 767px) {
    flex-flow: column;
  }
`;

const ProfilePicContainer = styled.div`
  margin-right: 2rem;
  @media screen and (max-width: 767px) {
    margin-right: 0;
  }
`;

const DetailsContainer = styled.div``;

export interface ArtistDetailsProps {
  artist: any;
}
export const ArtistDetails = ({ artist }: ArtistDetailsProps) => {
  return (
    <Flex>
      <ProfilePicContainer>
        <ArtistPicture artist={artist} noDetails />
      </ProfilePicContainer>
      <DetailsContainer>
        <Details details={artist} />
        <Social />
        <EventResults events={artist.events} loading={!artist} />
      </DetailsContainer>
    </Flex>
  );
};
