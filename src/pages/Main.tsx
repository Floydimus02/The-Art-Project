import React from "react";
import useSWR from "swr";
import { Events } from "../components/events/events";

export const Main = () => {
  const { data: cityData, error: cityError } = useSWR("cities.json");
  if (cityError) {
    throw cityError;
  }

  return (
    <div
      style={{
        maxWidth: "1080px",
        margin: "auto",
        padding: "0 1rem",
        transition: "0.4s all ease",
      }}
    >
      <Events cities={cityData?.cities} />
    </div>
  );
};
