/** @jsx jsx */
import { css, jsx } from "@emotion/core";
import { useContext, DetailedHTMLProps, AnchorHTMLAttributes } from "react";
import { ThemeContext } from "../../../theme/provider/theme-provider";

const linkStyle = css`
  text-decoration: none;
`;

export const Link = ({
  children,
  ...props
}: DetailedHTMLProps<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  HTMLAnchorElement
>) => {
  const { colors } = useContext(ThemeContext);
  return (
    <a
      target="_blank"
      rel="noopener noreferrer"
      css={[
        linkStyle,
        {
          color: colors.primary,
          "&:hover": {
            color: colors.primaryLight,
          },
          "&:active": {
            color: colors.primaryDark,
          },
        },
      ]}
      {...props}
    >
      {children}
    </a>
  );
};
