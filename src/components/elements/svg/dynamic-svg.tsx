import React, { useRef, useState, useEffect, useContext } from "react";
import { ThemeContext } from "../../../theme/provider/theme-provider";
export interface DyanamicSVGProps {
  name: string;
}

export const DynamicSVG = ({ name }: DyanamicSVGProps) => {
  /**
   * All thanks to https://stackoverflow.com/questions/61339259/how-to-dynamically-import-svg-and-render-it-inline/61472427#61472427
   */
  const ImportedSVGRef = useRef<any>(null);
  const [loading, setLoading] = useState(false);
  const { colors } = useContext(ThemeContext);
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
    return <ImportedSVG fill={colors.primary} />;
  }

  return null;
};
