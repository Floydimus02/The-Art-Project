/** @jsx jsx */
import { jsx } from "@emotion/core";
import { useContext } from "react";
import { ThemeContext } from "../../theme/provider/theme-provider";

interface headerProps {}
export const Header = (props: headerProps) => {
  const { colors } = useContext(ThemeContext);
  return (
    <div
      css={{
        height: "2rem",
        alignItems: "center",
        padding: "1rem",
        display: "flex",
        maxWidth: "1080px",
        margin: "0 auto",
        justifyContent: "flex-end",
      }}
    >
      <div>
        <a
          target="_blank"
          rel="noopener noreferrer"
          href="http://backstage.prismo.net"
          css={{
            textDecoration: "none",
            color: colors.primary,
            fontWeight: "bold",
          }}
        >
          <span>Backstage</span>
        </a>
      </div>
    </div>
  );
};
