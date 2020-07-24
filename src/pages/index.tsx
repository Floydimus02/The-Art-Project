import React, { Suspense } from "react";
import { Switch, Route, BrowserRouter } from "react-router-dom";
import { Header } from "../components/common/header";
import { ScrollToTop } from "../components/elements/scroll/scroll-top";

const Backstage = React.lazy(() => import("./Backstage"));
const Main = React.lazy(() => import("./Main"));
const Artists = React.lazy(() => import("./Artists"));
const ArtistProfile = React.lazy(() => import("./ArtistProfile"));

export const Root = () => {
  return (
    <BrowserRouter>
      <Header />
      <ScrollToTop />
      <Suspense fallback={<div />}>
        <Switch>
          <Route path="/backstage">
            <Backstage />
          </Route>
          <Route path="/artists/:id">
            <ArtistProfile />
          </Route>
          <Route path="/artists">
            <Artists />
          </Route>
          <Route path="/">
            <Main />
          </Route>
        </Switch>
      </Suspense>
    </BrowserRouter>
  );
};
