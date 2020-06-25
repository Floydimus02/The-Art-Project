// eslint-disable-next-line @typescript-eslint/no-unused-vars
import React, { useState } from "react";
/** @jsx jsx */
import { jsx } from "@emotion/core";
interface IReadMoreProps {
  text: string;
  maxLength: number;
}

const getTextToDisplay = ({
  text,
  maxLength,
  showAll,
}: {
  text: string;
  maxLength: number;
  showAll: boolean;
}) => {
  if (showAll) {
    return `${text} `;
  }
  if (text.length <= maxLength) {
    return text;
  } else {
    return `${text.substr(0, maxLength)}... `;
  }
};

export const ReadMore = ({ text, maxLength }: IReadMoreProps) => {
  const [showAll, setShowAll] = useState(false);
  const trigger = (
    <button
      css={{
        padding: 0,
        background: "none",
        border: 0,
        outline: 0,
        cursor: "pointer",
        color: "#0074D9",
        "&:active": {
          border: "none",
        },
        "&:hover": {
          color: "#001f3f",
        },
      }}
      onClick={() => setShowAll(!showAll)}
    >
      {showAll ? "Read less" : "Read more"}
    </button>
  );
  const displayText = getTextToDisplay({ text, maxLength, showAll });
  return (
    <div>
      {displayText}
      {text.length > maxLength && trigger}
    </div>
  );
};
