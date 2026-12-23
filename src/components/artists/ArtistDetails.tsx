// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2020 to 2026 iamsuneeth, Suvam Singh and Floydimus. Credit term: see NOTICE.md

import React from "react";
import styled from "@emotion/styled";
import { ArtistPicture } from "./ArtistPicture";
import { EventResults } from "../events/event-results";
import { Details } from "./Details";
import { Social, socialLink } from "./Social";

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

const socialKeys = [
  "website",
  "instagram",
  "pinterest",
  "youtube",
  "soundcloud",
  "artstation",
  "bandcamp",
  "spotify",
  "twitch",
  "flickr",
  "deviantart",
  "emailaddress",
];

const createLinks = (artist: any): socialLink[] => {
  const socialLinks = socialKeys.map((key) => {
    if (artist[key]) {
      if (key === "email") {
        if (artist.emailsetting !== "Public") {
          return null;
        }
        return {
          type: key,
          link: `mailto:${artist[key]}`,
        };
      }
      return {
        type: key,
        link: artist[key],
      };
    }
    return null;
  });

  return socialLinks.filter((link) => !!link) as socialLink[];
};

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
        <Social links={createLinks(artist)} />
        <EventResults events={artist.events} loading={!artist} />
      </DetailsContainer>
    </Flex>
  );
};
