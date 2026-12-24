// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2020 to 2026 iamsuneeth, Suvam Singh and Floydimus. Credit term: see NOTICE.md

import React from "react";
import styled from "@emotion/styled";
import { PersonIcon } from "../elements/icons/person";
import { CheckIcon } from "../elements/icons/check";
import useSWR from "swr";
import { InstaImageFetcher } from "../../api/fetchers";

const deDupeInterval = 24 * 60 * 1000;

const ProfileWrapper = styled.div<{
  profilePic?: string;
  plain: boolean;
}>`
  border: 2px solid #64617d;
  border-radius: 50%;
  padding: 1em;
  margin-bottom: 1em;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  transition: all 0.5s ease;
  background-color: #64617d;
  height: 64px;
  width: 64px;
  ${(props) =>
    props.profilePic &&
    `background-image:url(${props.profilePic});background-size:cover;`}

  ${(props) =>
    props.plain &&
    `height: 128px;
  width: 128px;`}
`;

const StyledCheckIcon = styled(CheckIcon)<{ plain: boolean }>`
  position: absolute;
  right: -5px;
  bottom: 10px;
  color: #ff6584;
  background: white;
  ${(props) => props.plain && `right:5px;`}
`;

const StyledCell = styled.div<{ plain: boolean }>`
  display: flex;
  flex-flow: column;
  align-items: center;
  justify-content: space-around;
  transition: all 0.5s ease;
  border-radius: 3px;
  padding: 1rem;
  ${(props) =>
    !props.plain &&
    `&:hover > div:first-of-type {
    box-shadow: 0 5px 5px rgba(0, 0, 0, 0.09), 0 5px 5px rgba(0, 0, 0, 0.14);
    transform:scale(1.05);
  }}`}
`;

export interface ArtistPictureProps {
  artist: any;
  noDetails?: boolean;
}
export const ArtistPicture = ({
  artist,
  noDetails = false,
}: ArtistPictureProps) => {
  const { data } = useSWR(
    // Without an Instagram source, skip the request and show the person icon
    process.env.REACT_APP_INSTA_URL
      ? artist.userName || artist.username
      : null,
    InstaImageFetcher,
    {
      dedupingInterval: deDupeInterval,
    }
  );
  let profilePicUrl;
  if (data) {
    const {
      graphql: {
        user: { profile_pic_url },
      },
    } = data;
    profilePicUrl = profile_pic_url;
  }

  return (
    <StyledCell plain={noDetails}>
      <ProfileWrapper profilePic={profilePicUrl} plain={noDetails}>
        {!profilePicUrl && (
          <PersonIcon size={noDetails ? "6em" : "4em"} color="#ff6584" />
        )}
        {artist.verified && (
          <StyledCheckIcon
            size={noDetails ? "2em" : undefined}
            style={{ borderRadius: "50%" }}
            plain={noDetails}
          />
        )}
      </ProfileWrapper>

      {!noDetails && <label>{artist.name}</label>}
    </StyledCell>
  );
};
