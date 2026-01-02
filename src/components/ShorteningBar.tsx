export default function ShorteningBar() {



    return(
    <div className="shorten-bar">
      <input type="text" id="url-input" placeholder="Shorten a link here..." required/>
      <button className="shorten-btn" id="shorten-btn">Shorten It!</button>
      <span id="url-input-error"></span>
    </div>
    )
}