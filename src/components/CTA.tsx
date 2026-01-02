
import CTAimage from "../images/illustration-working.svg"

export default function CTA() {



    return(
    <div className="CTA">
      <div className="CTA-front">
        <h1>More than just shorter links</h1>
        <p>Build your brand’s recognition and get detailed insights 
      on how your links are performing.</p>
        <button className="CTA-Btn" id="CTA-Btn">Get Started</button>
      </div>
      <img src={CTAimage} alt="image of a person sitting at a desk with a computer"/>
    </div>
    )
}