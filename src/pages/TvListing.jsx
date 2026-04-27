import Header from '../components/Header'
import Footer from '../components/Footer'
import Sidebar from '../components/Sidebar'
import products from '../data/products'
import ProductCard from '../components/ProductCard'
import "./TvListing.css"
function Home() {
  const tvs = products.filter(p => p.category === 'tv')
  return (
    <div className='home-container'>
      <Header />
      <div className="main-layout">
        <Sidebar products={products} />
      <main>
        <div className="toolbar">
            <span className="product-count">{tvs.length} products</span>
            <select className="sort">
              <option>Price: High to Low</option>
              <option>Price: Low to High</option>
            </select>
          </div>
          <div className="products-grid">
            {tvs.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
      </main>
        </div>
      <Footer />
      </div>


  )
}

export default Home