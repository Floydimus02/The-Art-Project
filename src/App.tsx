import React from "react";
import "antd/dist/antd.css";
import "./theme/main.scss";
import { Layout } from "antd";
import { Main } from "./pages/Main";
import { SWRConfig } from "swr";
import { Request } from "./api/axios";
import { TapErrorboundary } from "./components/error/error-boundary";
import { Background } from "./components/elements/background";

const { Content } = Layout;
export const App = () => {
  return (
    <SWRConfig
      value={{
        fetcher: (url: string) => Request.get(url).then((r) => r.data),
      }}
    >
      <TapErrorboundary>
        <Content style={{ minHeight: "100vh", position: "relative" }}>
          <Background />
          <Main />
        </Content>
      </TapErrorboundary>
    </SWRConfig>
  );
};
