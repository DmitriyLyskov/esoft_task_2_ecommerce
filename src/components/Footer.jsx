import './Footer.css'
function Footer() {
    return (
        <footer className='footer'>
          <div className='footer-content'>
            <div className='footer-column'>
            <h2>About</h2>
            <p>TechStore-лучший выбор!</p>
            </div>
            <div className='footer-column'>
            <h2>Support</h2>
            <ul>
                <li>FAQ</li>
                <li>Shipping</li>
                <li>Returns</li>
                <li>Contact</li>
            </ul>
            </div>
            <div className='footer-column'>
            <h2>Legal</h2>
            <ul>
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
            </ul>
            </div>
            <div className='footer-column'>
            <h2>Newsietter</h2>
            <div className="letter">
            <input type="email" placeholder="Email"/>
            <button>Subscribe</button>
                </div>
            </div>
        </div>
            <div className='copyright'>© 2026 TechStore. All rights reserved.</div>
        </footer>
    )
}
export default Footer