// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2020 to 2026 iamsuneeth, Suvam Singh and Floydimus. Credit term: see NOTICE.md

import React from "react";
import { MapIcon } from "../elements/icons/map";
import { Description } from "../elements/text/description";
import styled from "@emotion/styled";

const Heading = styled.h2`
  margin-bottom: 0.2rem;

  @media screen and (max-width: 767px) {
    text-align: center;
  }
`;

const SubHeading = styled.div`
  margin-top: 0.2rem;
  margin-bottom: 1rem;

  @media screen and (max-width: 767px) {
    text-align: center;
  }
`;

export interface DetailsProps {
  details: any;
}
export const Details = ({ details }: DetailsProps) => {
  return (
    <div>
      <Heading>{details.name}</Heading>
      <SubHeading>
        <MapIcon size="1em" /> {details.location}
      </SubHeading>
      <Description>{details.about}</Description>
    </div>
  );
};
