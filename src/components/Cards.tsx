import brandicon from "../images/icon-brand-recognition.svg"
import recordsicon from "../images/icon-detailed-records.svg"
import customizeicon from "../images/icon-fully-customizable.svg"

export default function Cards() {



    return(
 <div className="cards">
      <div className="brand">
        <img src={brandicon}/>
        <h3>Brand Recognition</h3>
        <p>Boost your brand recognition with each click. Generic links don’t 
    mean a thing. Branded links help instill confidence in your content.</p>
      </div>
      <div className="line"></div>
      <div className="records">
        <img src={recordsicon}/>
        <h3>Detailed Records</h3>
        <p>Gain insights into who is clicking your links. Knowing when and where 
    people engage with your content helps inform better decisions.</p>
      </div>
      <div className="line"></div>
      <div className="customizable">
        <img src={customizeicon}/>
        <h3>Fully Customizable</h3>
        <p>Improve brand awareness and content discoverability through customizable 
    links, supercharging audience engagement.</p>
      </div>
    </div>
    )
}