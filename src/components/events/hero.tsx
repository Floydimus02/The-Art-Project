import React from "react";
import styled from "@emotion/styled";
import useSWR from "swr";
import { PATH } from "../../constants/constants";

const StyledContainer = styled.div<{ hero: string }>`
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
  ${(props) => ` background-image: url(${props.hero})`}
`;

const StyledHeader = styled.h1`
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

export const Hero = () => {
  const { data, error } = useSWR("taglines.json", {
    revalidateOnFocus: false,
    errorRetryCount: 10,
  });
  const heroIndex = getRandom(144, 1);
  const tagLines = data?.taglines;
  return (
    <div>
      <StyledContainer hero={`${PATH.images}/hero/${heroIndex}.svg`} />
      <div>
        <StyledHeader>
          {tagLines && tagLines.length > 0 && !error
            ? tagLines[getRandom(tagLines.length - 1, 0)]
            : fallBackTagLine}
        </StyledHeader>
      </div>
    </div>
  );
};
