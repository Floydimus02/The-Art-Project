import React from "react";
import "flexboxgrid";
import "antd/dist/antd.css";
import "./theme/main.scss";
import { Main } from "./pages/Main";
import { SWRConfig } from "swr";
import { Request } from "./api/axios";
import { TapErrorboundary } from "./components/error/error-boundary";
import { Background } from "./components/elements/background";
import { Hero } from "./components/events/hero";

export const App = () => {
  return (
    <SWRConfig
      value={{
        fetcher: (url: string) => Request.get(url).then((r) => r.data),
      }}
    >
      <TapErrorboundary>
        <Background />
        <Hero />
        <Main />
      </TapErrorboundary>
    </SWRConfig>
  );
};
