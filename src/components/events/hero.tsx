// eslint-disable-next-line @typescript-eslint/no-unused-vars
import React, { useState, useEffect, useContext } from "react";
/** @jsx jsx */
import { css, jsx } from "@emotion/core";
import useSWR from "swr";
import { ThemeContext } from "../../theme/provider/theme-provider";

const heroContainerStyles = css`
  display: flex;
  min-height: 10rem;
  align-items: flex-end;
  margin: 1rem auto;
  position: relative;
  padding-bottom: 0;
  background-size: contain;
  background-position: 50% 100%;
  background-repeat: no-repeat;
  & > div {
    width: 100%;
  }
  @media screen and (min-width: 430px) {
    min-height: 15rem;
    max-width: 600px;
  }
  @media screen and (min-width: 768px) {
    min-height: 20rem;
    max-width: 1080px;
  }
`;

const headerStyle = css`
  font-weight: 600;
  font-size: 1.5rem;
  text-overflow: ellipsis;
  overflow: hidden;
  white-space: nowrap;
  @media screen and (max-width: 400px) {
    font-size: 1.2rem;
  }
`;

const fallBackTagLine = "Attend an interesting gig";

/**
 * Math.floor(Math.random() * (max - min + 1)) + min;
 */
const getRandom = (max: number, min: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

export const Hero = () => {
  const [hero, setHero] = useState("");

  const { colors } = useContext(ThemeContext);

  useEffect(() => {
    const loadHero = async () => {
      const heroIndex = getRandom(144, 1);
      const { default: heroImage } = await import(
        `../../images/hero/${heroIndex}.svg`
      );
      setHero(heroImage);
    };

    loadHero();
  }, [colors.primary]);

  const { data, error } = useSWR("taglines.json", {
    revalidateOnFocus: false,
    errorRetryCount: 10,
  });
  const tagLines = data?.taglines;
  return (
    <div className="row center-xs">
      <div
        className="col-xs-12"
        css={[
          heroContainerStyles,
          {
            backgroundImage: `url(${hero})`,
          },
        ]}
      ></div>
      <div className="col-xs-12">
        <h1 css={headerStyle}>
          {hero && tagLines && tagLines.length > 0 && !error
            ? tagLines[getRandom(tagLines.length - 1, 0)]
            : fallBackTagLine}
        </h1>
      </div>
    </div>
  );
};
