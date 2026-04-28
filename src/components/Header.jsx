import './Header.css'
import Basket from '../assets/basket.svg'
import user from '../assets/user.svg'
function Header({ pageType, setPageType, cart}) {
    const cartCount = Object.values(cart).reduce((sum, count) => sum +count, 0)
  return (
    <header className="header">
        <a href="tv" className="logo" onClick={() => setPageType('tv')}>
        TechStore
        </a>
    <nav className="nav">
        <button className={pageType === 'tv' ? 'active' : ""} onClick={() => setPageType('tv')}>TV</button>
        <button className={pageType === 'phone' ? 'active' : ""} onClick={() => setPageType('phone')}>Phone</button>
        <button className={pageType === 'laptop' ? 'active' : ""} onClick={() => setPageType('laptop')}>Laptop</button>
    </nav>
    <div className="icons">
        <button className="basket-user" onClick={() => setPageType('cart')}>
            <img src={Basket} alt="basket" width="24" height="24"/>
            {cartCount > 0 && <span className='badge'>{cartCount}</span>}
        </button>
        <button className="basket-user">
            <img src={user} alt="user" width="24" height="24"/>
        </button>
    </div>
    </header>
  )
}
export default Header