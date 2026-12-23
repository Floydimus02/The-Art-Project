// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2020 to 2026 iamsuneeth, Suvam Singh and Floydimus. Credit term: see NOTICE.md

import { useEffect, useState } from "react";

const mobileAgentList = /Android|BlackBerry|iPhone|iPad|iPod|Opera Mini|IEMobile|WPDesktop/i;

export const useDeviceDetection = () => {
  const [isMobile, setMobile] = useState(false);
  useEffect(() => {
    const userAgent =
      (typeof window !== "undefined" && window.navigator.userAgent) || "";
    const isMobile = !!userAgent.match(mobileAgentList);
    setMobile(isMobile);
  }, []);
  return { isMobile };
};
