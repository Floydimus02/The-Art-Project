import React from "react";
import RSelect, { Props } from "react-select";

export type SelectOption = {
  label: string;
  value: string;
};

const SelectDefaultStyles = {};

export const Select = ({ css, ...props }: Props<SelectOption>) => {
  return (
    <RSelect<SelectOption>
      {...props}
      styles={{
        control: (styles) => ({ ...styles, ...SelectDefaultStyles }),
      }}
      theme={(theme) => ({
        ...theme,
        colors: {
          ...theme.colors,
          primary: "#00bfa6",
          primary25: "#b3fff5",
          primary75: "#00e6c7",
          primary50: "#1affe1",
        },
      })}
    />
  );
};
