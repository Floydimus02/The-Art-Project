import React, { useContext } from "react";
import RSelect, { Props } from "react-select";
import makeAnimated from "react-select/animated";

import { ThemeContext } from "../../../theme/provider/theme-provider";

const animatedComponents: any = makeAnimated();

export type SelectOption = {
  label: string;
  value: string;
};

export const Select = ({ css, ...props }: Props<SelectOption>) => {
  const theme = useContext(ThemeContext);
  return (
    <RSelect<SelectOption>
      {...props}
      blurInputOnSelect={true}
      styles={{
        option: (styles, { isFocused }) => ({
          ...styles,
          color: isFocused ? theme.colors.white : styles.color,
          "&:active": {
            color: theme.colors.white,
          },
        }),
        multiValue: (styles) => ({
          ...styles,
          backgroundColor: theme.colors.primary,
        }),
        multiValueLabel: (styles) => ({ ...styles, color: theme.colors.white }),
        multiValueRemove: (styles) => ({
          ...styles,
          backgroundColor: theme.colors.primary,
          color: theme.colors.white,
          ":hover": { backgroundColor: theme.colors.primaryDark },
        }),
      }}
      theme={(selectTheme) => ({
        ...selectTheme,
        colors: {
          ...selectTheme.colors,
          primary: theme.colors.primaryDark,
          primary25: theme.colors.primaryLight,
          primary75: theme.colors.primary,
          primary50: theme.colors.primaryLight,
        },
      })}
      components={animatedComponents}
    />
  );
};
