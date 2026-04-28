import products from "../data/products";
import "./Cart.css"

function Cart({ cart, setCart, pageType, setPageType}) {
    const cartItems = Object.entries(cart)
    .map(([id, quantity]) => {
        const product = products.find(p => p.id === Number(id))
        return {...product, quantity}
    })
    .filter(item => item)
    const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
    const tax = subtotal * 0.08
    const total = subtotal + tax

    const upQuantity = (productId) => {
        setCart(prev => ({
            ...prev,
            [productId]: (prev[productId] || 0) + 1
        }))
    }
    const downQuantity = (productId) => {
    setCart(prev => {
      const newCount = (prev[productId] || 0) - 1
      if (newCount <= 0) {
        const { [productId]: _, ...rest } = prev
        return rest
      }
      return { ...prev, [productId]: newCount }
    })
  }
    const removeItem = (productId) => {
    setCart(prev => {
      const { [productId]: _, ...rest } = prev
      return rest
    })
  }
if (cartItems.length === 0) {
    return (
      <div className="cart-empty-container">
      <div className="cart-empty">
        <h2>Your cart is empty</h2>
        <button className="continue-shopping" onClick={() => setPageType('tv')}>
          Continue Shopping
        </button>
      </div>
      </div>
    )
  }
  return (
    <div className="cart-page-container">
    <div className="cart-page">
      <div className="cart-items">
        <h2>Shopping Cart</h2>
        <div className="cart-items-list">
          {cartItems.map(item => (
            <div key={item.id} className="cart-item">
              <img src={item.images[0]} alt={item.model} className="cart-item-image" />
              <div className="cart-item-info">
                <div className="cart-item-brand">{item.make}</div>
                <div className="cart-item-model">{item.model}</div>
                <div className="cart-item-price">${item.price.toLocaleString()}</div>
              </div>
              <div className="cart-item-controls">
                <button onClick={() => downQuantity(item.id)}>−</button>
                <span>{item.quantity}</span>
                <button onClick={() => upQuantity(item.id)}>+</button>
              </div>
              <div className="cart-item-total">
                ${(item.price * item.quantity).toLocaleString()}
              </div>
              <button className="cart-item-remove" onClick={() => removeItem(item.id)}>
                <img className="remove" src="cross.svg"/>
              </button>
            </div>
          ))}
        </div>
      </div>
      
      <div className="cart-summary">
        <h3>Order Summary</h3>
        <div className="summary-row">
          <span>Subtotal</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        <div className="summary-row">
          <span>Tax (8%)</span>
          <span>${tax.toFixed(2)}</span>
        </div>
        <div className="summary-row">
          <span>Shipping</span>
          <span>Calculated at checkout</span>
        </div>
        <div className="summary-row total">
          <span>Total</span>
          <span>${total.toFixed(2)}</span>
        </div>
        <button className="checkout-btn">Proceed to Checkout</button>
        <button className="back-shopping" onClick={() => setPageType('tv')}>
          Back to Shopping
        </button>
      </div>
    </div>
  </div>
  )
}
export default Cart