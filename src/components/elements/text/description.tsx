// eslint-disable-next-line @typescript-eslint/no-unused-vars
import React, { ReactElement, ReactNodeArray, ReactNode } from "react";
/** @jsx jsx */
import { css, jsx } from "@emotion/core";

interface DescriptionProps {
  label?: string;
  children: ReactNodeArray | ReactNode;
  secondary?: boolean;
}

const columnStyle = css`
  padding-bottom: 1rem;
`;

const labelStyle = css`
  &:after {
    display: inline-block;
    content: ":";
    padding: 0 0.4rem 0 0.2rem;
  }
`;

export const Description = ({
  label,
  children,
  secondary = false,
}: DescriptionProps) => {
  return (
    <div className="row">
      <div
        className={label ? "col-xs-12 col-md-6" : "col-xs-12"}
        css={[
          columnStyle,
          {
            color: secondary ? "#888" : "inherit",
            lineHeight: secondary ? "1.4rem" : "inherit",
          },
        ]}
      >
        {label && <span css={labelStyle}>{label}</span>}
        <span>{children}</span>
      </div>
    </div>
  );
};
