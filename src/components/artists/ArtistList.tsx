import React from "react";

export interface ArtistListProps {
  artists: any[];
}
export const ArtistList = (props: ArtistListProps) => {
  return <div data-testid="artistlist"></div>;
};
