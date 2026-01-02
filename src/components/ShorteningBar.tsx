import { useContext, useEffect, useState } from "react";
import { useFetch } from "../hooks/useFetch";
import UrlContext from "../context/urlContext";



export default function ShorteningBar() {
  const [formData, setFormData] = useState<string>("");
  const [isValid, setIsValid] = useState(true)
  const { data, loading, error, triggerFetch } = useFetch<any>();
  const { addUrl}= useContext(UrlContext)

  const handleShorten = () => {
    if (formData.trim()) {
     triggerFetch(formData); 
     setIsValid(URL.canParse(formData))
    }
  };
  const handleChange: React.ChangeEventHandler<HTMLInputElement> =(e) =>{
    let newValue = e.target.value
    setFormData(e.target.value)
    setIsValid(URL.canParse(formData))
  }
    useEffect(() => {
    if (data && data.link) {
      addUrl(data.id, data.long_url, data.link);
    }
  }, [data]);

  return (
    <div className="shorten-bar">
      <input 
        type="url" 
        placeholder="Shorten a link here..."
        value={formData} 
        onChange={handleChange} 
      />
      <button onClick={handleShorten} disabled={loading}>
        {loading ? "Loading..." : "Shorten It!"}
      </button>
      {error && <span id="url-input-error">{error}</span>}
      {!isValid && <span id="url-input-error">Please type a link</span>}
    </div>
  );
}
