import React, { DetailedHTMLProps, InputHTMLAttributes } from "react";
/** @jsx jsx */
import { css, jsx, SerializedStyles } from "@emotion/core";
import { CrossIcon } from "../icons/cross";

export interface InputProps
  extends DetailedHTMLProps<
    InputHTMLAttributes<HTMLInputElement>,
    HTMLInputElement
  > {
  containerStyles?: SerializedStyles;
  inputStyles?: SerializedStyles;
  clearButtonStyle?: SerializedStyles;
  onClear?: () => void;
}

const defaultContainerStyles = css`
  background-color: hsl(0, 0%, 100%);
  border-color: hsl(0, 0%, 80%);
  border-radius: 4px;
  border-style: solid;
  border-width: 1px;
  cursor: default;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  min-height: 38px;
  outline: 0 !important;
  position: relative;
  transition: all 100ms;
  box-sizing: border-box;
  width: 100%;
`;

const defaultInputStyles = css`
  align-items: center;
  display: flex;
  flex: 1;
  flex-wrap: wrap;
  padding: 2px 8px;
  -webkit-overflow-scrolling: touch;
  position: relative;
  overflow: hidden;
  box-sizing: border-box;
  background: none;
  border: 0;
  outline: 0;
  color: #333333;
`;

const buttonDefaultStyles = css`
  display: flex;
  align-items: center;
  background: none;
  border: none;
  outline: 0;
  padding: 0;
`;

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      containerStyles,
      inputStyles,
      clearButtonStyle,
      onClear,
      value,
      disabled,
      ...props
    },
    ref
  ) => {
    return (
      <div
        css={[
          defaultContainerStyles,
          disabled
            ? {
                backgroundColor: "hsl(0, 0%, 95%)",
                borderColor: "hsl(0, 0%, 95%)",
              }
            : {},
          containerStyles,
        ]}
      >
        <input
          {...props}
          ref={ref}
          value={value}
          css={[defaultInputStyles, inputStyles]}
        />
        {value && (
          <button
            onFocus={(event) => event?.stopPropagation()}
            css={[buttonDefaultStyles, clearButtonStyle]}
            onClick={onClear}
          >
            <CrossIcon style={{ padding: "8px" }} />
          </button>
        )}
      </div>
    );
  }
);
