import Header from '../components/Header'
import Footer from '../components/Footer'
import Sidebar from '../components/Sidebar'
import products from '../data/products'
import ProductCard from '../components/ProductCard'
import "./TvListing.css"
import { useState } from 'react'
export function PhoneListing({ cart, setCart, pageType, setPageType }) {
  const phones = products.filter(p => p.category === 'phone')
  const [selectedBrand, setSelectedBrand] = useState('')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState(5000)
  const [sortBy, setSortBy] = useState('low-to-high')
  const [filtProducts, setFiltProducts] = useState(phones)

  const applyFilters = () => {
    let filtered = [...phones]
    if (selectedBrand) {
      filtered = filtered.filter(p => p.brand === selectedBrand)
    }
    const min = minPrice ? Number(minPrice) : 0
    const max = maxPrice ? Number(maxPrice) : Infinity
    filtered = filtered.filter(p => p.price >= min && p.price <= max)

    if (sortBy === "low-to-high") {
      filtered.sort((a, b) => a.price - b.price) }
      else {
        filtered.sort((a, b) => b.price - a.price)}
      setFiltProducts(filtered)
  }
    const handleSortChange = (newSortBy) => {
    setSortBy(newSortBy)
    const sorted = [...filtProducts]
      if (newSortBy === "low-to-high") {
        sorted.sort((a, b) => a.price - b.price)
      } else {
        sorted.sort((a, b) => b.price - a.price)
      }
      setFiltProducts(sorted)
    }
  return (
    <div className='home-container'>
      <div className="main-layout">
        <Sidebar products={phones} 
        selectedBrand = {selectedBrand}
        setSelectedBrand = {setSelectedBrand}
        minPrice = {minPrice}
        maxPrice = {maxPrice}
        setMinPrice = {setMinPrice}
        setMaxPrice = {setMaxPrice}
        applyFilters = {applyFilters}   
        />
      <main>
        <div className="toolbar">
            <span className="product-count">{filtProducts.length} products</span>
            <select className="sort" value = {sortBy} onChange={(e) => handleSortChange(e.target.value)}>
              <option value ="high-to-low">Price: High to Low</option>
              <option value ="low-to-high">Price: Low to High</option>
            </select>
          </div>
          <div className="products-grid">
            {filtProducts.map(product => (
              <ProductCard key={product.id} product={product} cart={cart} setCart={setCart}/>
            ))}
          </div>
      </main>
        </div>
      </div>
          )
}

