// eslint-disable-next-line @typescript-eslint/no-unused-vars
import React, { ReactElement, useContext } from "react";

/** @jsx jsx */
import { css, jsx } from "@emotion/core";
import { ThemeContext } from "../../../theme/provider/theme-provider";

const tagStyle = css`
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  color: rgba(0, 0, 0, 0.65);
  font-size: 14px;
  font-variant: tabular-nums;
  line-height: 1.5715;
  list-style: none;
  font-feature-settings: "tnum", "tnum";
  display: inline-block;
  height: auto;
  margin-right: 8px;
  padding: 0 7px;
  font-size: 12px;
  line-height: 20px;
  white-space: nowrap;
  border: 1px solid #d9d9d9;
  border-radius: 3px;
  cursor: default;
  opacity: 1;
  transition: all 0.3s cubic-bezier(0.78, 0.14, 0.15, 0.86);
`;

interface TagProps {
  children: ReactElement;
  color?: string;
  fontColor?: string;
  borderColor?: string;
}

export const Tag = ({ children, color, fontColor, borderColor }: TagProps) => {
  const {
    theme: { colors },
  } = useContext(ThemeContext);
  return (
    <span
      css={[
        tagStyle,
        {
          backgroundColor: color || colors.primary,
          color: fontColor ? fontColor : colors.white,
          border: borderColor ? `1px solid ${borderColor}` : "none",
        },
      ]}
    >
      {children}
    </span>
  );
};
