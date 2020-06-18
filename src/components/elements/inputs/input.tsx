import React from "react";
import AInput, { InputProps } from "antd/es/input";

const defaultProps: Partial<InputProps> = {
  size: "large",
};

export const Input = React.forwardRef<AInput, InputProps>((props, ref) => {
  return <AInput ref={ref} {...defaultProps} {...props} />;
});
