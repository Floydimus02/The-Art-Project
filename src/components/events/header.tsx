import React from "react";
import { keyframes } from "@emotion/core";
import styled from "@emotion/styled";
import { useContext } from "react";
import { ThemeContext, Theme } from "../../theme/provider/theme-provider";
import { PATH } from "../../constants/constants";

const rotate = keyframes`
20%, 100% {
  transform: rotate(360deg);
}
`;

const StyledHeader = styled.header`
  height: 2rem;
  align-items: center;
  padding: 1rem;
  display: flex;
  max-width: 1080px;
  margin: 0 auto;
  justify-content: space-between;
`;

const StyledHeaderLink = styled.a<
  React.DetailedHTMLProps<
    React.AnchorHTMLAttributes<HTMLAnchorElement>,
    HTMLAnchorElement
  > &
    Theme
>`
  text-decoration: none;
  font-weight: bold;
  color: ${(props) => props.colors.primary};
`;

const StyledLogo = styled(StyledHeaderLink)`
  display: flex;
  align-items: center;
  & > span {
    margin-left: 0.5rem;
  }
  & > img {
    animation: ${rotate} 10s ease infinite;
  }
`;

interface headerProps {}
export const Header = (props: headerProps) => {
  const { theme } = useContext(ThemeContext);
  return (
    <StyledHeader>
      <div>
        <StyledLogo href="/" {...theme}>
          <img
            src={`${PATH.images}/icons/logo.png`}
            width="36"
            height="36"
            alt="TAP logo"
          />
          <span>Let's TAP it</span>
        </StyledLogo>
      </div>
      <div>
        <StyledHeaderLink href="http://backstage.prismo.net" {...theme}>
          <span>Backstage</span>
        </StyledHeaderLink>
      </div>
    </StyledHeader>
  );
};
