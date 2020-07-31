import React from "react";
import styled from "@emotion/styled";
import { AiOutlineMail, AiOutlineInstagram } from "react-icons/ai";
import {
  FaFacebookSquare,
  FaTwitterSquare,
  FaSpotify,
  FaSoundcloud,
  FaYoutube,
} from "react-icons/fa";
const Flex = styled.div`
  display: flex;
  & > svg {
    &:not(:first-of-type) {
      margin: 0 1rem;
    }
    &:first-of-type {
      margin-right: 1rem;
    }
  }

  @media screen and (max-width: 767px) {
    font-size: 95%;
    & > svg {
      &:not(:first-of-type) {
        margin: 0 0.8rem;
      }
      &:first-of-type {
        margin-right: 0.8rem;
      }
    }
  }
`;
export interface SocialProps {}
export const Social = (props: SocialProps) => {
  return (
    <Flex>
      <AiOutlineMail size={"2em"} />
      <AiOutlineInstagram size={"2em"} />
      <FaFacebookSquare size={"2em"} />
      <FaTwitterSquare size={"2em"} />
      <FaSpotify size={"2em"} />
      <FaSoundcloud size={"2em"} />
      <FaYoutube size={"2em"} />
    </Flex>
  );
};
