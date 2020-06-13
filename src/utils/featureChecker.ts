import { isMobile } from "react-device-detect";

export class FeatureCheck {
  static get hasNativeDateSupport() {
    const input = document.createElement("input");
    const value = "random";
    input.setAttribute("type", "date");
    input.setAttribute("value", value);
    return input.value !== value;
  }

  static get isMobile() {
    return isMobile;
  }
}
