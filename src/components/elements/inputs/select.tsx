import React, { useContext } from "react";
import RSelect, { Props } from "react-select";
import { ThemeContext } from "../../../theme/provider/theme-provider";

export type SelectOption = {
  label: string;
  value: string;
};

export const Select = ({ css, ...props }: Props<SelectOption>) => {
  const theme = useContext(ThemeContext);
  return (
    <RSelect<SelectOption>
      {...props}
      styles={{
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
          primary: theme.colors.primary,
          primary25: theme.colors.primaryLight,
          primary75: theme.colors.primary,
          primary50: theme.colors.primaryLight,
        },
      })}
    />
  );
};
