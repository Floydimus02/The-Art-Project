// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2020 to 2026 iamsuneeth, Suvam Singh and Floydimus. Credit term: see NOTICE.md

import { Request, InstaRequest } from "./axios";

export const APIFetcher = (url: string) => Request.get(url).then((r) => r.data);

export const InstaImageFetcher = (userName: string) =>
  InstaRequest.get(`${userName}/?__a=1`).then((r) => r.data);
