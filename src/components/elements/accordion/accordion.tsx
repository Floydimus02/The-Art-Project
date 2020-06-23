import React, { useState, ReactElement } from "react";
import { AccordionContext } from "./accordion-context";

interface AccordionProps {
  children: ReactElement[];
}

export const Accordion = ({ children }: AccordionProps) => {
  const [activePanel, setActivePanel] = useState(-1);

  return (
    <AccordionContext.Provider
      value={{
        active: activePanel,
        setActive: setActivePanel,
      }}
    >
      {children}
    </AccordionContext.Provider>
  );
};
