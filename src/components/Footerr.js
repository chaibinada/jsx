import React from 'react'

function Footerr() {
  return (
    <footer>
    <div className="footer-top">
        <div className="footer-section">
          <h4>Company</h4>
          <ul>
            <li>About</li>
            <li>Careers</li>
            <li>Press</li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Resources</h4>
          <ul>
            <li>Help Center</li>
            <li>Blog</li>
            <li>Privacy Policy</li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Follow Us</h4>
          <ul className="socials">
            <li>Facebook</li>
            <li>Twitter</li>
            <li>Instagram</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Google Play. All rights reserved.</p>
        <div className="footer-badges">
          <img style={{height:'30px'}}
            src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
            alt="Google Play Store"
          />
          <img
            src="https://icon-icons.com/download-file?file=https%3A%2F%2Fimages.icon-icons.com%2F2699%2FPNG%2F512%2Fapple_appstore_logo_icon_168587.png&id=168587&pack_or_individual=pack"
            alt="App Store"
          />
        </div>
      </div>
    </footer>
  )
}

export default Footerr
