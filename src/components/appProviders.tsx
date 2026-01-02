import { useEffect, useMemo, useState, type ReactNode } from "react";
import { useSessionStorage } from "../hooks/useSessionStorage";
import UrlContext from "../context/urlContext";


interface AppProvidersProps {
  children: ReactNode;
}

export function AppProviders({ children }: AppProvidersProps) {
  const [urlList, setUrlList] = useSessionStorage<string[]>("Urls", []);

  const copyUrl = async (url: string) => {
    try {
        await navigator.clipboard.writeText(url)
    } catch (error) {
        console.error("Error copying to clipboard", error)
    }
  };

  const UrlValue = useMemo(() => ({ 
    urlList,
    copyUrl
  }), [urlList]);

  return (
    <UrlContext.Provider value={UrlValue}>
      {children}
    </UrlContext.Provider>
  );
}