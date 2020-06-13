import React from "react";
import "antd/dist/antd.css";
import { Layout } from "antd";
import { Main } from "./pages/Main";
import { SWRConfig } from "swr";
import { Request } from "./api/axios";
import { TapErrorboundary } from "./components/error/error-boundary";

const { Content } = Layout;
export const App = () => {
  return (
    <Layout>
      <SWRConfig
        value={{
          fetcher: (url: string) => Request.get(url).then((r) => r.data),
        }}
      >
        <TapErrorboundary>
          <Content style={{ minHeight: "100vh", position: "relative" }}>
            <Main />
          </Content>
        </TapErrorboundary>
      </SWRConfig>
    </Layout>
  );
};
