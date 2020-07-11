// eslint-disable-next-line @typescript-eslint/no-unused-vars
import React, { useState, useEffect, useContext } from "react";
/** @jsx jsx */
import { css, jsx } from "@emotion/core";
import useSWR from "swr";
import { ThemeContext } from "../../theme/provider/theme-provider";
import { motion } from "framer-motion";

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
  text-align: center;
  @media screen and (max-width: 400px) {
    font-size: 1.2rem;
  }
`;

const fallBackTagLine = "";

/**
 * Math.floor(Math.random() * (max - min + 1)) + min;
 */
const getRandom = (max: number, min: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const variants = {
  loaded: { opacity: 0 },
  loading: { opacity: 1 },
};

export const Hero = () => {
  const [hero, setHero] = useState("");

  const {
    theme: { meta, colors },
  } = useContext(ThemeContext);

  useEffect(() => {
    const loadHero = async () => {
      const heroIndex = getRandom(144, 1);
      const { default: heroImage } = await import(
        `../../images/hero/${heroIndex}.svg`
      );
      setHero(heroImage);
    };

    loadHero();
  }, [meta.refreshCount]);

  const { data, error } = useSWR("taglines.json", {
    revalidateOnFocus: false,
    errorRetryCount: 10,
  });
  const tagLines = data?.taglines;
  return (
    <div>
      <div
        css={[
          heroContainerStyles,
          {
            backgroundImage: `url(${hero})`,
          },
        ]}
      >
        <motion.div
          animate={hero ? "loaded" : "loading"}
          variants={variants}
          transition={{ ease: "easeOut", duration: 2 }}
          css={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: colors.white,
          }}
        ></motion.div>
      </div>
      <div>
        <h1 css={headerStyle}>
          {hero && tagLines && tagLines.length > 0 && !error
            ? tagLines[getRandom(tagLines.length - 1, 0)]
            : fallBackTagLine}
        </h1>
      </div>
    </div>
  );
};
