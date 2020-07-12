/** @jsx jsx */
import { jsx, css, keyframes } from "@emotion/core";
import { useContext } from "react";
import { ThemeContext } from "../../theme/provider/theme-provider";
import { PATH } from "../../constants/constants";

const rotate = keyframes`
20%, 100% {
  transform: rotate(360deg);
}
`;

const HeaderStyle = css`
  height: 2rem;
  align-items: center;
  padding: 1rem;
  display: flex;
  max-width: 1080px;
  margin: 0 auto;
  justify-content: space-between;
`;

const HeaderLinkStyle = css`
  text-decoration: none;
  font-weight: bold;
`;

const LogoStyle = css`
  ${HeaderLinkStyle};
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
  const {
    theme: { colors },
  } = useContext(ThemeContext);
  return (
    <div css={HeaderStyle}>
      <div>
        <a href="/" css={[LogoStyle, { color: colors.primary }]}>
          <img
            src={`${PATH.images}/icons/logo.png`}
            width="36"
            height="36"
            alt="TAP logo"
          />
          <span>Let's TAP it</span>
        </a>
      </div>
      <div>
        <a
          href="http://backstage.prismo.net"
          css={[
            HeaderLinkStyle,
            {
              color: colors.primary,
            },
          ]}
        >
          <span>Backstage</span>
        </a>
      </div>
    </div>
  );
};
