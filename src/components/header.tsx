
import logo from "../images/logo.svg"
import dropdown from "../images/dropdown.png"
export default function Header() {



    return(
    <header role="banner" className="header">
      <div className="front-header">
        <img src={logo} alt="Shortly logo"/>
        <h5>Features</h5>
        <h5>Pricing</h5>
        <h5>Resources</h5>
      </div>
      <div className="back-header">
        <h5>Login</h5>
        <button className="sign-up-btn" id="sign-up-btn">Sign Up</button>
        <div className="dropdown">
          <img src={dropdown} alt="a dropdown icon"/>
          <div className="dropdown-content">
            <p>Features</p>
            <p>Pricing</p>
            <p>Resources</p>
            <button className="sign-up-btn-dd" id="sign-up-btn">Sign Up</button>
          </div>
        </div>
      </div>
    </header>
    )
}