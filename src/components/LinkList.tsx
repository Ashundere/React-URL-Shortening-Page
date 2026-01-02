import { useContext, useState } from "react"
import UrlContext from "../context/UrlContext"
import type { Url } from "../types"

export default function LinkList() {

const {urlList, copyUrl} = useContext(UrlContext)

const [activeButton, setActiveButton] = useState<string>("")


const handleClick =(url:Url)=>{
    copyUrl(url)
    setActiveButton(url.id)
}

    return(
    <div className="link-list" id="link-list">
        {urlList.map((url) =>
        <div key={url.id}>
            <p>Original Link:{url.long_url}  Shortened:{url.link}</p>
            <button style={{backgroundColor: activeButton == url.id? "hsl(257, 27%, 26%)": "hsl(180, 66%, 49%)"}}
            onClick={()=> handleClick(url)}>{activeButton == url.id? "Copied": "Copy"}</button>
        </div>
        )}

    </div>
    )
}