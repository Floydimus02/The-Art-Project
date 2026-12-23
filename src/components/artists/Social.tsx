// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2020 to 2026 iamsuneeth, Suvam Singh and Floydimus. Credit term: see NOTICE.md

import React from "react";
import styled from "@emotion/styled";
import { AiOutlineMail, AiOutlineInstagram } from "react-icons/ai";
import { BsWindow } from "react-icons/bs";
import {
  FaFacebookSquare,
  FaTwitterSquare,
  FaSpotify,
  FaSoundcloud,
  FaYoutube,
  FaArtstation,
  FaPinterest,
  FaFlickr,
  FaBandcamp,
  FaDeviantart,
  FaTwitch,
} from "react-icons/fa";
import { Link } from "../elements/text/Link";
import { IconType } from "react-icons/lib";
const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(4em, 1fr));
  grid-row-gap: 1em;

  @media screen and (max-width: 767px) {
    font-size: 80%;
    display: flex;
    justify-content: center;

    & > a {
      margin: 0 0.5em;
    }
  }
`;

const IconMap: { [key: string]: IconType } = {
  instagram: AiOutlineInstagram,
  artstation: FaArtstation,
  deviantart: FaDeviantart,
  pinterest: FaPinterest,
  soundcloud: FaSoundcloud,
  spotify: FaSpotify,
  twitch: FaTwitch,
  youtube: FaYoutube,
  website: BsWindow,
  flickr: FaFlickr,
  emailaddress: AiOutlineMail,
  bandcamp: FaBandcamp,
  twitter: FaTwitterSquare,
  facebook: FaFacebookSquare,
};

const getSocialLink = ({ type, link }: socialLink) => {
  const IconTorender = IconMap[type];
  if (!IconTorender) {
    return null;
  }
  return (
    <Link href={link} key={type}>
      <IconTorender size={"2em"} />
    </Link>
  );
};

export type socialLink = {
  link: string;
  type: string;
};

export interface SocialProps {
  links: socialLink[];
}
export const Social = ({ links }: SocialProps) => {
  return <Grid>{links.map((link) => getSocialLink(link))}</Grid>;
};
