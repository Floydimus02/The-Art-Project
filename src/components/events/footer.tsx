/** @jsx jsx */
import { jsx } from "@emotion/core";
import { useContext } from "react";
import { ThemeContext } from "../../theme/provider/theme-provider";
export interface footerProps {}
export const Footer = (props: footerProps) => {
  const {
    theme: { colors },
  } = useContext(ThemeContext);
  return (
    <div
      css={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "4rem",
        margin: "0 auto",
        width: "100%",
        maxWidth: "1080px",
      }}
    >
      <div>{"some text for now"}</div>
      <div
        css={{
          height: "3px",
          width: "100%",
          borderRadius: "10px",
          backgroundColor: colors.primary,
        }}
      ></div>
      <div>Best viewed without Internet Explorer</div>
    </div>
  );
};
