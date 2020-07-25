import React from "react";
import styled from "@emotion/styled";

const StyledHeading = styled.h2`
  text-align: center;
`;

export interface HeroProps {}
export const Hero = (props: HeroProps) => {
  return (
    <div data-testid="hero">
      <StyledHeading>Art. Peace. Good Vibes.</StyledHeading>
    </div>
  );
};
