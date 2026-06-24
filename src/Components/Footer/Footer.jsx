import './Footer.css'
import { FaTwitter, FaInstagram, FaFacebookF } from 'react-icons/fa';


function Footer() {
  return (
    <div className='Footer'>
      <h1>Wishbone+Partners</h1>
      <div className="Footer_p">
        <p>Powered by Webflow</p>
        <p>All rights reserved Wishbone+Partners, Inc.</p>
      </div>
      <div className="Footer_icons">
        <FaTwitter />
        <FaInstagram />
        <FaFacebookF />
      </div>
    </div>
  )
}

export default Footer