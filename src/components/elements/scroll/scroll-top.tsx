// eslint-disable-next-line @typescript-eslint/no-unused-vars
import React, { useEffect, useState, useCallback, useContext } from "react";
import { DownArrow } from "../icons/down-arrow";
import { motion } from "framer-motion";
/** @jsx jsx */
import { jsx } from "@emotion/core";
import { ThemeContext } from "../../../theme/provider/theme-provider";

export const ScrollToTop = () => {
  const [visible, setVisible] = useState(false);

  const {
    theme: { colors },
  } = useContext(ThemeContext);

  useEffect(() => {
    const scrollListener = (e: Event) => {
      if (window.pageYOffset > 300) {
        setVisible(true);
      } else {
        setVisible(false);
      }
      return () => window.removeEventListener("scroll", scrollListener);
    };

    window.addEventListener("scroll", scrollListener);
  }, []);

  const scrollToTop = useCallback(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);

  if (!visible) {
    return null;
  }

  return (
    <motion.button
      css={{
        backgroundColor: colors.primary,
        position: "fixed",
        borderRadius: "50%",
        height: "50px",
        width: "50px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        right: 20,
        bottom: 20,
        border: 0,
        cursor: "pointer",
        WebkitTapHighlightColor: "transparent",
        "&:focus": {
          outline: 0,
        },
        "&:hover": {
          backgroundColor: colors.primaryLight,
        },
        "&:active": {
          backgroundColor: colors.primaryDark,
        },
      }}
      initial={{
        opacity: 0,
        translateY: 20,
      }}
      animate={{
        opacity: 1,
        translateY: 0,
      }}
      onClick={scrollToTop}
    >
      <DownArrow transform="rotate(180)" color="#fff" />
    </motion.button>
  );
};
