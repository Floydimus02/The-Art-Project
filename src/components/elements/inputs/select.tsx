import React from "react";
import ASelect, { SelectProps, SelectValue } from "antd/es/select";

const defaultProps: Partial<Omit<
  SelectProps<SelectValue>,
  "value" | "defaultValue"
>> = {
  bordered: false,
  size: "large",
};

export class Select<VT extends SelectValue> extends React.Component<
  SelectProps<VT>
> {
  render() {
    const { children, ...rest } = this.props;
    return (
      <ASelect {...defaultProps} {...rest}>
        {children}
      </ASelect>
    );
  }
}

export const Option = ASelect.Option;
