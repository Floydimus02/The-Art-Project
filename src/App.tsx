import React from "react";
import "flexboxgrid";
import { globalStyles } from "./theme/global";
import { Main } from "./pages/Main";
import { SWRConfig } from "swr";
import { Global } from "@emotion/core";
import { Request } from "./api/axios";
import { TapErrorboundary } from "./components/error/error-boundary";
import { Hero } from "./components/events/hero";
import { ScrollToTop } from "./components/elements/scroll/scroll-top";
import { ThemeProvider, getTheme } from "./theme/provider/theme-provider";
import { Header } from "./components/events/header";

export const App = () => {
  return (
    <ThemeProvider value={getTheme()}>
      <SWRConfig
        value={{
          fetcher: (url: string) => Request.get(url).then((r) => r.data),
        }}
      >
        <Global styles={globalStyles} />
        <TapErrorboundary>
          <Header />
          <Hero />
          <Main />
          <ScrollToTop />
        </TapErrorboundary>
      </SWRConfig>
    </ThemeProvider>
  );
};
