import React from "react";
import { Switch, Route, BrowserRouter } from "react-router-dom";
import { Main } from "./Main";
import { Header } from "../components/common/header";
import { ScrollToTop } from "../components/elements/scroll/scroll-top";
import { Backstage } from "./Backstage";

export const Root = () => {
  return (
    <BrowserRouter>
      <Header />
      <ScrollToTop />
      <Switch>
        <Route path="/backstage">
          <Backstage />
        </Route>
        <Route path="/">
          <Main />
        </Route>
      </Switch>
    </BrowserRouter>
  );
};
