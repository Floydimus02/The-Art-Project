import React from "react";
import { Switch, Route, BrowserRouter, Redirect } from "react-router-dom";
import { Main } from "./Main";
import { Header } from "../components/common/header";
import { ScrollToTop } from "../components/elements/scroll/scroll-top";
import { Backstage } from "./Backstage";
import { NotFound } from "./NotFound";

export const Root = () => {
  return (
    <BrowserRouter>
      <Header />
      <ScrollToTop />
      <Switch>
        <Route path="/backstage">
          <Backstage />
        </Route>
        <Route exact path="/">
          <Main />
        </Route>
        <Route exact path="/404">
          <NotFound />
        </Route>
        <Redirect to="/404" />
      </Switch>
    </BrowserRouter>
  );
};
