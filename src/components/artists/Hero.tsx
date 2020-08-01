import React from "react";
import styled from "@emotion/styled";

const StyledHeading = styled.h2`
  text-align: center;
  margin-bottom: 2rem;
`;

export interface HeroProps {}
export const Hero = (props: HeroProps) => {
  return (
    <div data-testid="hero">
      <StyledHeading>One link to rule them all</StyledHeading>
    </div>
  );
};
