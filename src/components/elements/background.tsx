// eslint-disable-next-line @typescript-eslint/no-unused-vars
import React from "react";
import img from "../../images/undraw_celebration_0jvk.svg";
/** @jsx jsx */
import { css, jsx } from "@emotion/core";

const backgroundStyle = css`
  margin: auto;
  margin-top: 1rem;
  background: url(${img}) no-repeat;
  background-size: 50%;
  background-position: center;
  min-height: 10rem;
  max-width: 1080px;
  @media screen and (min-width: 420px) {
    min-height: 10rem;
  }

  @media screen and (min-width: 768px) {
    min-height: 20rem;
    background-size: 30%;
  }
`;

export const Background = () => {
  return <div css={backgroundStyle}></div>;
};
