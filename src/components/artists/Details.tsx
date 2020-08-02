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
