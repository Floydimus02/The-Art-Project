import React from "react";
import "flexboxgrid";
import { globalStyles } from "./theme/global";
import { Main } from "./pages/Main";
import { SWRConfig } from "swr";
import { Global } from "@emotion/core";
import { Request } from "./api/axios";
import { TapErrorboundary } from "./components/error/error-boundary";
import { Background } from "./components/elements/background";
import { Hero } from "./components/events/hero";
import { StickyContainer } from "react-sticky";
import { ScrollToTop } from "./components/elements/scroll/scroll-top";

export const App = () => {
  return (
    <SWRConfig
      value={{
        fetcher: (url: string) => Request.get(url).then((r) => r.data),
      }}
    >
      <Global styles={globalStyles} />
      <TapErrorboundary>
        <StickyContainer>
          <Hero />
          <Main />
          <Background />
          <ScrollToTop />
        </StickyContainer>
      </TapErrorboundary>
    </SWRConfig>
  );
};
