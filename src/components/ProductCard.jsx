import { useState } from 'react'
import './ProductCard.css'
import emptyheart from '../assets/heart-empty.svg'
import heart from '../assets/heart.svg'
function ProductCard( { product, cart, setCart }) {
    const [currentImage, setCurrentImage] = useState(0)
    const [isLiked, setIsLiked] = useState(false)
    const cartCount = cart[product.id] || 0
    const ManyImages = product.images.length > 1
    const addToCart = () => {
      setCart(prev => ({
        ...prev,
        [product.id] : (prev[product.id] || 0) + 1
      }))
    }
    const upQuantity = () => {
      setCart(prev => ({
      ...prev,
      [product.id] : (prev[product.id] || 0) + 1
      }))
    }
    const downQuantity = () => {
    setCart(prev => {
      const newCount = (prev[product.id] || 0) - 1
      if (newCount <= 0) {
        const { [product.id]: _, ...rest } = prev
        return rest
      }
      return { ...prev, [product.id]: newCount }
    })
  }

    const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % product.images.length)
    }
    const prevImage = () => {
        setCurrentImage((prev) => (prev === 0 ? product.images.length - 1 : prev - 1))
    }
    return (
    <div className="product-card">
      {product.isSpecialOffer && (<div className="special-badge">Special Offer</div>)}
      <div className="carousel">
        <img src={product.images[currentImage]} alt={product.model} className="carousel-image"/>
        
        {ManyImages && (
          <>
            <button className="carousel-btn carousel-prev" onClick={prevImage}>‹</button>
            <button className="carousel-btn carousel-next" onClick={nextImage}>›</button>
            <div className="dots">
              {product.images.map((_, idx) => (
                <span key={idx} className={`dot ${idx === currentImage ? 'active' : ''}`} onClick={() => setCurrentImage(idx)}/>
              ))}
            </div>
          </>
        )}
      </div>
      
      <div className="product-info">
        <div className="brand">{product.make}</div>
        <div className="model">{product.model}</div>
        <div className="price">${product.price.toLocaleString()}</div>
      </div>
      
      <div className="card-actions">
        <button className="like" onClick={() => setIsLiked(!isLiked)}>
          <img src={isLiked ? heart : emptyheart} alt={isLiked ? 'Liked' : 'Not liked'} width="24"  height="24"/>
        </button>
        
        <div className="cart-controls">
          {cartCount === 0 ? (<button className="adding" onClick={addToCart}>Add to Cart</button>) :
          (<div className="counter">
              <button onClick={downQuantity}>−</button>
              <span>{cartCount} in cart</span>
              <button onClick={upQuantity}>+</button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProductCard