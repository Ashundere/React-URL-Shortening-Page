import { useMemo, type ReactNode } from "react";
import { useSessionStorage } from "../hooks/useSessionStorage";
import UrlContext from "../context/UrlContext";
import type { Url } from "../types";


interface AppProvidersProps {
  children: ReactNode;
}

export function AppProviders({ children }: AppProvidersProps) {
  const [urlList, setUrlList] = useSessionStorage<Url[]>("Urls", []);

  const copyUrl = async (url: Url) => {
    try {
        await navigator.clipboard.writeText(url.link)
    } catch (error) {
        console.error("Error copying to clipboard", error)
    }
  };
    const addUrl = (id: string, long_url: string, link: string) => {
      setUrlList((prev) => [...prev, {id, long_url, link}]);
  };

  const UrlValue = useMemo(() => ({ 
    urlList,
    addUrl,
    copyUrl
  }), [urlList]);

  console.log("Session Storage List: ", urlList)
  return (
    <UrlContext.Provider value={UrlValue}>
      {children}
    </UrlContext.Provider>
  );
}