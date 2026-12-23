// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2020 to 2026 iamsuneeth, Suvam Singh and Floydimus. Credit term: see NOTICE.md

import React, { Component, ErrorInfo } from "react";

export class TapErrorboundary extends Component {
  state = {
    error: null,
  };

  static getDerivedStateFromError(error: any) {
    return {
      error,
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(error, info);
  }

  render() {
    if (this.state.error) {
      return <h1>404</h1>;
    }
    return this.props.children;
  }
}
