// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2020 to 2026 iamsuneeth, Suvam Singh and Floydimus. Credit term: see NOTICE.md

import React, { DetailedHTMLProps, InputHTMLAttributes } from "react";
import styled from "@emotion/styled";
import { css } from "@emotion/core";
import { CrossIcon } from "../icons/cross";

export interface InputProps
  extends DetailedHTMLProps<
    InputHTMLAttributes<HTMLInputElement>,
    HTMLInputElement
  > {
  onClear?: () => void;
}

const InputContainer = styled.div<InputProps>`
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
  ${(props) =>
    props.disabled &&
    css`
      background-color: hsl(0, 0%, 95%);
      border-color: hsl(0, 0%, 95%);
    `}
`;

const StyledInput = styled.input`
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

const StyledClear = styled.button`
  display: flex;
  align-items: center;
  background: none;
  border: none;
  outline: 0;
  padding: 0;
`;

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ onClear, value, ...props }, ref) => {
    return (
      <InputContainer {...props}>
        <StyledInput {...props} ref={ref} value={value} />
        {value && (
          <StyledClear
            onFocus={(event) => event?.stopPropagation()}
            onClick={onClear}
          >
            <CrossIcon style={{ padding: "8px" }} />
          </StyledClear>
        )}
      </InputContainer>
    );
  }
);
