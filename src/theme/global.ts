import { css } from "@emotion/core";
// variable font
const baseFont = require("./fonts/Quicksand/Quicksand-VariableFont_wght.ttf");

// static font for fallback

const baseFontNormal = require("./fonts/Quicksand/static/Quicksand-Regular.ttf");
const baseFontLight = require("./fonts/Quicksand/static/Quicksand-Light.ttf");
const baseFontBold = require("./fonts/Quicksand/static/Quicksand-SemiBold.ttf");

export const globalStyles = css`
  @supports (font-variation-settings: "wght" 200) {
    @font-face {
      font-family: "Quicksand";
      src: url(${baseFont});
    }
  }

  @supports not (font-variation-settings: "wght" 200) {
    @font-face {
      font-family: "Quicksand";
      src: url(${baseFontNormal});
      font-style: normal;
      font-weight: 400;
    }

    @font-face {
      font-family: "Quicksand";
      src: url(${baseFontLight});
      font-style: normal;
      font-weight: 200;
    }

    @font-face {
      font-family: "Quicksand", sans-serif;
      src: url(${baseFontBold});
      font-style: normal;
      font-weight: 600;
    }
  }

  html,
  body {
    padding: 0;
    margin: 0;
    color: #808080;
    font-family: "Quicksand", sans-serif;
    height: 100vh;
    input {
      font-size: 1rem;
      color: #808080;
      font-family: "Quicksand", sans-serif;
    }
  }
  #root {
    height: 100vh;
    position: relative;
    overflow-x: hidden;
  }
`;
