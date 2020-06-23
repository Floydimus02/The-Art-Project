// eslint-disable-next-line @typescript-eslint/no-unused-vars
import React, { ReactElement } from "react";

/** @jsx jsx */
import { css, jsx } from "@emotion/core";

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
  border-radius: 2px;
  cursor: default;
  opacity: 1;
  transition: all 0.3s cubic-bezier(0.78, 0.14, 0.15, 0.86);
`;

interface TagProps {
  children: ReactElement;
  color?: string;
}

export const Tag = ({ children, color }: TagProps) => {
  return (
    <span
      css={[
        tagStyle,
        {
          backgroundColor: color || "#fff",
          color: color ? "#fff" : "rgba(0, 0, 0, 0.65)",
          border: color ? "none" : "1px solid #d9d9d9",
        },
      ]}
      color={color}
    >
      {children}
    </span>
  );
};
