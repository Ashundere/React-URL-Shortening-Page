import type { UrlContextTypes } from "../types";
import React from "react";

export const UrlContext = React.createContext<UrlContextTypes>({
  urlList: [],
  addUrl: () => console.warn("no url provided"),
  copyUrl: () => console.warn('no url provided'),
});

export default UrlContext