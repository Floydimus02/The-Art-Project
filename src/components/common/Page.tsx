// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2020 to 2026 iamsuneeth, Suvam Singh and Floydimus. Credit term: see NOTICE.md

import React, { ReactNode, ReactNodeArray } from "react";
import { Helmet } from "react-helmet";

export interface PageProps {
  title: string;
  children: ReactNode | ReactNodeArray;
}
export const Page = ({ title, children }: PageProps) => {
  return (
    <>
      <Helmet>
        <title>{title}</title>
      </Helmet>
      {children}
    </>
  );
};
