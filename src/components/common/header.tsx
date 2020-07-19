import React from "react";
import { keyframes } from "@emotion/core";
import styled from "@emotion/styled";
import { useContext } from "react";
import { ThemeContext, Theme } from "../../theme/provider/theme-provider";
import { PATH } from "../../constants/constants";
import { Link, useRouteMatch } from "react-router-dom";
import { Link as ExternalLink } from "../elements/text/Link";
import { PencilIcon } from "../elements/icons/pencil";
import { useTracking } from "../../hooks/useTracking";
const rotate = keyframes`
20%, 100% {
  transform: rotate(360deg);
}
`;

const StyledHeader = styled.header`
  height: 4rem;
  box-sizing: border-box;
  align-items: center;
  display: flex;
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 1rem;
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

const StyledRouterLink = styled(Link)`
  text-decoration: none;
  font-weight: bold;
  color: ${(props: any) => props.colors.primary};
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
  useTracking();
  const match = useRouteMatch({
    path: "/backstage",
  });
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
        {!match && (
          <StyledRouterLink to="/backstage" {...theme}>
            <span>Backstage</span>
          </StyledRouterLink>
        )}
        {match && (
          <>
            <PencilIcon
              style={{
                verticalAlign: "bottom",
                marginRight: "5px",
                fontWeight: "bold",
              }}
              color={theme.colors.primary}
            />
            <ExternalLink href="https://docs.google.com/forms/d/e/1FAIpQLSf3SDeymLFxr8Zzfhlgcus2s-DDSHru6FdEPUpG5CDdBWimwQ/viewform">
              Feedback
            </ExternalLink>
          </>
        )}
      </div>
    </StyledHeader>
  );
};
