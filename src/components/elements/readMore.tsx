import { Button } from "antd";
import React, { useState } from "react";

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
    <Button
      size="small"
      style={{ padding: 0 }}
      onClick={() => setShowAll(!showAll)}
      type="link"
    >
      {showAll ? "Read less" : "Read more"}
    </Button>
  );
  const displayText = getTextToDisplay({ text, maxLength, showAll });
  return (
    <div>
      {displayText}
      {text.length > maxLength && trigger}
    </div>
  );
};
