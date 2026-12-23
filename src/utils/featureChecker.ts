// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2020 to 2026 iamsuneeth, Suvam Singh and Floydimus. Credit term: see NOTICE.md

export class FeatureCheck {
  static get hasNativeDateSupport() {
    const input = document.createElement("input");
    const value = "random";
    input.setAttribute("type", "date");
    input.setAttribute("value", value);
    return input.value !== value;
  }
}
