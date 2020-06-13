import React, { Component, ErrorInfo } from "react";
import { Result, Button } from "antd";

export class TapErrorboundary extends Component {
  state = {
    error: null,
  };

  static getDerivedStateFromError(error: any) {
    return {
      error,
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(error, info);
  }

  render() {
    if (this.state.error) {
      return (
        <Result
          status="500"
          title="Error occurred"
          subTitle="Sorry, we are not able to fetch the data now. Please try after sometime."
          extra={
            <Button type="primary" onClick={() => window.location.reload()}>
              Refresh
            </Button>
          }
        />
      );
    }
    return this.props.children;
  }
}
