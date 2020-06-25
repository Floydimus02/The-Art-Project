// eslint-disable-next-line @typescript-eslint/no-unused-vars
import React, { ReactNode, ReactNodeArray } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAccordionContext } from "./useAccordionContext";
import { DownArrow } from "../icons/down-arrow";
/** @jsx jsx */
import { css, jsx } from "@emotion/core";

interface AccordionPanelProps {
  id: number;
  children: ReactNode | ReactNodeArray;
  header: ReactNode;
}

const panelStyle = css`
  margin-bottom: 1rem;
  border-bottom: 0;
  border-radius: 3px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.09), 0 1px 2px rgba(0, 0, 0, 0.14);
  background-color: #fff;
  overflow-y: hidden;
  padding: 1rem;
`;

export const AccordionPanel = ({
  id,
  children,
  header,
}: AccordionPanelProps) => {
  const { active, setActive } = useAccordionContext();
  const isActive = active === id;

  return (
    <motion.div
      css={panelStyle}
      initial={{ opacity: 0, translateY: 20 }}
      animate={{ opacity: 1, translateY: 0 }}
      exit={{ opacity: 0 }}
    >
      <motion.header
        initial={false}
        style={{
          margin: 0,
          display: "flex",
          userSelect: "none",
          cursor: "pointer",
          WebkitTapHighlightColor: "transparent",
        }}
        onClick={() => setActive(isActive ? -1 : id)}
      >
        <div css={{ flex: 1 }}>{header}</div>
        <motion.div
          animate={{ rotate: isActive ? 180 : 0, transformOrigin: "50% 50%" }}
          css={{ display: "flex", alignItems: "center" }}
        >
          <DownArrow />
        </motion.div>
      </motion.header>
      <AnimatePresence initial={false}>
        {isActive && (
          <motion.section
            key="content"
            initial="collapsed"
            animate="open"
            exit="collapsed"
            variants={{
              open: { opacity: 1, height: "auto" },
              collapsed: { opacity: 0, height: 0 },
            }}
            transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
          >
            {children}
          </motion.section>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
