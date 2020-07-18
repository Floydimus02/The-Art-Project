import React from "react";
import styled from "@emotion/styled";

const StyleFooter = styled.footer`
  height: 3rem;
  box-sizing: border-box;
  padding: 0 1rem;
  width: 100%;
`;

const StyleFooterContent = styled.div`
  max-width: 1280px;
  align-items: center;
  height: 100%;
  align-items: center;
  display: flex;
  justify-content: space-between;
  margin: 0 auto;
`;

interface FooterProps {}
export const Footer = (props: FooterProps) => {
  return (
    <StyleFooter>
      <StyleFooterContent></StyleFooterContent>
    </StyleFooter>
  );
};
