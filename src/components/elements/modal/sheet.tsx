// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2020 to 2026 iamsuneeth, Suvam Singh and Floydimus. Credit term: see NOTICE.md

/** @jsx jsx */
import { jsx, css } from "@emotion/core";

const sheetWrapperStyle = css`
  background-color: rgba(0, 0, 0, 0.2);
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
`;

const sheetStyle = css`
  background-color: #fff;
  position: absolute;
  bottom: 0;
  border-top-left-radius: 5px;
  border-top-right-radius: 5px;
  width: 100%;
  height: 400px;
`;

export interface sheetProps {}
export const Sheet = (props: sheetProps) => {
  return (
    <div data-testid="sheet" css={sheetWrapperStyle}>
      <div css={sheetStyle}></div>
    </div>
  );
};
