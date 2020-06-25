// eslint-disable-next-line @typescript-eslint/no-unused-vars
import React from "react";
/** @jsx jsx */
import { css, jsx } from "@emotion/core";
import img from "../../images/undraw_journey_lwlj.svg";

const heroList = [
  "Attend an interesting gig around you !!",
  "Find out what's happening in town !!",
];

export const Hero = () => {
  const heroPointer = Math.round(Math.random() * (heroList.length - 1));
  return (
    <div
      css={css`
        display: flex;
        min-height: 12rem;
        align-items: flex-end;
        padding: 1rem;
        padding-bottom: 0;
        font-family: "Lobster Two", cursive;
        background-image: url(${img});
        background-size: 50%;
        background-position: 80% 40%;
        background-repeat: no-repeat;
        max-width: 1080px;
        margin: auto;
        @media screen and (min-width: 430px) {
          min-height: 15rem;
        }
        @media screen and (min-width: 768px) {
          min-height: 20rem;
          background-size: 30%;
        }
      `}
    >
      <div className="row center-sm" css={{ width: "100%" }}>
        <div className="col-xs-12 col-sm-8">
          <h1
            css={css`
              font-weight: 200;
              font-size: 1.5rem;
              @media screen and (max-width: 400px) {
                font-size: 1.2rem;
              }
            `}
          >
            {heroList[heroPointer]}
          </h1>
        </div>
      </div>
    </div>
  );
};
