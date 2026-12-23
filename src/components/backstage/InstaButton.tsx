// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2020 to 2026 iamsuneeth, Suvam Singh and Floydimus. Credit term: see NOTICE.md

import React from "react";
import styled from "@emotion/styled";
import { Link } from "../elements/text/Link";
import { URLS } from "../../constants/constants";
import { FaInstagram } from "react-icons/fa";

const StyledBMC = styled(Link)`
  padding: 7px 15px 7px 0;
  line-height: 35px;
  height: 51px;
  text-decoration: none;
  display: inline-flex;
  background-color: #fff;
  border-radius: 8px;
  border: 1px solid transparent;
  letter-spacing: 0.6px;
  margin: 0 auto;
  box-sizing: border-box;
  transition: all 0.7s ease;

  &:hover,
  &:active,
  &:focus {
    text-decoration: none;
    box-shadow: 0 1px 2px rgba(190, 190, 190, 0.5);
    opacity: 0.85;
    padding-left: 10px;
  }

  & > svg {
    height: 34px;
    width: 35px;
    margin-bottom: 1px;
    box-shadow: none;
    border: none;
    vertical-align: middle;
  }

  @media screen and (max-width: 767px) {
    font-size: 90%;

    & > img {
      height: 32px;
      width: 33px;
    }
  }
`;

export const InstaButton = () => {
  return (
    <StyledBMC
      target="_blank"
      href={URLS.insta}
      title="opens buy me a coffee link of TAP"
    >
      <FaInstagram />
      <span style={{ marginLeft: "5px" }}>Instagram</span>
    </StyledBMC>
  );
};
