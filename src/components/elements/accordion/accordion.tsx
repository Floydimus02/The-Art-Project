// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2020 to 2026 iamsuneeth, Suvam Singh and Floydimus. Credit term: see NOTICE.md

import React, { useState, ReactElement, useEffect } from "react";
import { AccordionContext } from "./accordion-context";
import { AnimatePresence } from "framer-motion";

interface AccordionProps {
  children: ReactElement[];
}

export const Accordion = ({ children }: AccordionProps) => {
  const [activePanel, setActivePanel] = useState(-1);
  useEffect(() => {
    setActivePanel(-1);
  }, [children]);

  return (
    <AccordionContext.Provider
      value={{
        active: activePanel,
        setActive: setActivePanel,
      }}
    >
      <AnimatePresence>{children}</AnimatePresence>
    </AccordionContext.Provider>
  );
};
