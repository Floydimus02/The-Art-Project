import React from "react";
import RSelect, { Props } from "react-select";

export type SelectOption = {
  label: string;
  value: string;
};

export const Select = (props: Props<SelectOption>) => {
  return <RSelect<SelectOption> {...props} />;
};
