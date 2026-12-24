// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2020 to 2026 iamsuneeth, Suvam Singh and Floydimus. Credit term: see NOTICE.md

import React from "react";
import "./polyfills";
import "flexboxgrid";
import "react-loader-spinner/dist/loader/css/react-spinner-loader.css";
import { globalStyles } from "./theme/global";
import { SWRConfig } from "swr";
import { Global } from "@emotion/core";
import { Request } from "./api/axios";
import { withDemoDates } from "./api/demo-dates";
import { TapErrorboundary } from "./components/error/error-boundary";
import { ThemeProvider } from "./theme/provider/theme-provider";
import { Root } from "./pages";

export const App = () => {
  return (
    <ThemeProvider>
      <SWRConfig
        value={{
          fetcher: (url: string) => Request.get(url).then((r) => withDemoDates(r.data)),
        }}
      >
        <Global styles={globalStyles} />
        <TapErrorboundary>
          <Root />
        </TapErrorboundary>
      </SWRConfig>
    </ThemeProvider>
  );
};
