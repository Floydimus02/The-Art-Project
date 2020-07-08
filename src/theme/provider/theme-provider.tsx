import { createContext } from "react";

const baseColors = [
  {
    primary: "#FF6584",
    primaryLight: "#ff7896",
    primaryDark: "#d84064",
  },
  {
    primary: "#7F77FE",
    primaryLight: "#b5a6ff",
    primaryDark: "#474bca",
  },
  {
    primary: "#FE7F77",
    primaryLight: "#ffb1a6",
    primaryDark: "#c74f4b",
  },
  {
    primary: "#FEDF77",
    primaryLight: "#ffffa8",
    primaryDark: "#c9ad48",
  },
];

const commonColors = {
  white: "#fff",
  link: "#0074D9",
};

export interface Theme {
  colors: {
    primaryLight: string;
    primary: string;
    primaryDark: string;
    white: string;
    link: string;
  };
}

export const ThemeContext = createContext<Theme>({
  colors: {
    primary: "",
    primaryLight: "",
    primaryDark: "",
    white: "",
    link: "",
  },
});

export const ThemeProvider = ThemeContext.Provider;

export const getTheme = (): Theme => {
  /*
  Math.round(Math.random() * (baseColors.length - 1)); for randomizing colors
  */
  const colorIndex = 0;
  return {
    colors: {
      ...baseColors[colorIndex],
      ...commonColors,
    },
  };
};
