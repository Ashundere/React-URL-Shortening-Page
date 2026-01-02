import { useContext, useEffect, useState } from "react";
import { useFetch } from "../hooks/useFetch";
import UrlContext from "../context/urlContext";



export default function ShorteningBar() {
  const [formData, setFormData] = useState<string>("");
  const { data, loading, error, triggerFetch } = useFetch<any>();
  const { addUrl}= useContext(UrlContext)

  const handleShorten = () => {
    if (formData.trim()) {
     triggerFetch(formData); 
    }
  };

    useEffect(() => {
    if (data && data.link) {
      addUrl(data.id, data.long_url, data.link);
    }
  }, [data]);

  return (
    <div className="shorten-bar">
      <input 
        type="text" 
        placeholder="Shorten a link here..."
        value={formData} 
        onChange={(e) => setFormData(e.target.value)} 
      />
      <button onClick={handleShorten} disabled={loading}>
        {loading ? "Loading..." : "Shorten It!"}
      </button>
      {error && <span id="url-input-error">{error}</span>}
      {/* <div>
        {data?.link && <p>Shortened: {data.link}</p>}
      </div> */}
    </div>
  );
}
