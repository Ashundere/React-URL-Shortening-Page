import facebookicon from "../images/icon-facebook.svg"
import twittericon from "../images/icon-twitter.svg"
import pinteresticon from "../images/icon-pinterest.svg"
import instagramicon from "../images/icon-instagram.svg"
export default function Footer() {



    return(
  <footer className="footer">
    <h1>Shortly</h1>
    <div className="features">
      <h3>Features</h3>
      <p>Link Shortening</p>
      <p>Branded Links</p>
      <p>Analytics</p>
    </div>
    <div className="resources">
      <h3>Resources</h3>
      <p>Blog</p>
      <p>Developers</p>
      <p>Support</p>
    </div>
    <div className="company">
      <h3>Company</h3>
      <p>About</p>
      <p>Our Team</p>
      <p>Careers</p>
      <p>Contact</p>
    </div>
    <div className="icons">
      <img src={facebookicon}/>
      <img src={twittericon}/>
      <img src={pinteresticon}/>
      <img src={instagramicon}/>
    </div>
  </footer>
    )
}