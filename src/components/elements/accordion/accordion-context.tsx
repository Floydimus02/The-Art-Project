// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2020 to 2026 iamsuneeth, Suvam Singh and Floydimus. Credit term: see NOTICE.md

import React from "react";

interface IAccordionContext {
  active: number;
  setActive: (panel: number) => void;
}
export const AccordionContext = React.createContext<IAccordionContext>({
  active: -1,
  setActive: () => {},
});
