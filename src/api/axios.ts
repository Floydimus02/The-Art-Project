// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2020 to 2026 iamsuneeth, Suvam Singh and Floydimus. Credit term: see NOTICE.md

import Axios from "axios";

export const Request = Axios.create({
  // Falls back to the static demo data in public/data
  baseURL: process.env.REACT_APP_API_BASE_URL || "/data/",
});

export const InstaRequest = Axios.create({
  baseURL: process.env.REACT_APP_INSTA_URL,
});
