// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2020 to 2026 iamsuneeth, Suvam Singh and Floydimus. Credit term: see NOTICE.md
// Adapted from https://stackoverflow.com/a/61472427, under CC BY-SA 4.0

import React, { useRef, useState, useEffect } from "react";
export interface DyanamicSVGProps {
  name: string;
}

export const DynamicSVG = ({ name }: DyanamicSVGProps) => {
  /**
   * All thanks to https://stackoverflow.com/questions/61339259/how-to-dynamically-import-svg-and-render-it-inline/61472427#61472427
   */
  const ImportedSVGRef = useRef<any>(null);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    setLoading(true);
    const loadSVG = async () => {
      try {
        ImportedSVGRef.current = (
          await require(`../../../images/${name}.svg`)
        ).ReactComponent;
      } catch (err) {
        throw err;
      } finally {
        setLoading(false);
      }
    };
    loadSVG();
  }, [name]);

  if (!loading && ImportedSVGRef.current) {
    const { current: ImportedSVG } = ImportedSVGRef;
    return <ImportedSVG />;
  }

  return null;
};
