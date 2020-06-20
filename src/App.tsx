import React from "react";
import "antd/dist/antd.css";
import "./theme/main.scss";
import { Main } from "./pages/Main";
import { SWRConfig } from "swr";
import { Request } from "./api/axios";
import { TapErrorboundary } from "./components/error/error-boundary";
import { Background } from "./components/elements/background";

export const App = () => {
  return (
    <div style={{ overflowY: "auto" }}>
      <SWRConfig
        value={{
          fetcher: (url: string) => Request.get(url).then((r) => r.data),
        }}
      >
        <TapErrorboundary>
          <Background />
          <Main />
        </TapErrorboundary>
      </SWRConfig>
    </div>
  );
};
