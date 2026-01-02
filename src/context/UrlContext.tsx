import type { UrlContextTypes } from "../types";
import React from "react";

export const UrlContext = React.createContext<UrlContextTypes>({
  urlList: [],
  copyUrl: () => console.warn('no url provided'),
});

export default UrlContext