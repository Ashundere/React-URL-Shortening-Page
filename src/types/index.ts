export interface Url{
    id: string,
    long_url: string,
    link:string,
}

export interface UrlContextTypes{
    urlList: Url[],
    addUrl:(id: string, long_url: string, link: string) => void,
    copyUrl: (url:Url) => void
}