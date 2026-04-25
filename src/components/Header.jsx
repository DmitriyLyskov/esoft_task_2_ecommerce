import './Header.css'
import Basket from '../assets/basket.svg'
import user from '../assets/user.svg'
function Header() {
  return (
    <header className="header">
        <a href="/tv" className="logo">
        TechStore
        </a>
    <nav className="nav">
        <button className="active">TV</button>
        <button>Phone</button>
        <button>Laptop</button>
    </nav>
    <div className="icons">
        <button className="basket-user">
            <img src={Basket} alt="basket" width="24" height="24"/>
        </button>
        <button className="basket-user">
            <img src={user} alt="user" width="24" height="24"/>
        </button>
    </div>
    </header>
  )
}
export default Header