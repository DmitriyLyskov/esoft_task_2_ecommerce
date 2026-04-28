import "./Sidebar.css"
function Sidebar( {products , selectedBrand, setSelectedBrand, minPrice, setMinPrice, maxPrice, setMaxPrice, applyFilters} ) {
        const brands = [...new Set(products.map(p => p.brand))]
        return (
        <aside className="sidebar">
            <div className="title">
                Filters
            </div>
            <div className="filter">
                <h3>Brand</h3>
                <select className="select" value={selectedBrand} onChange={(e) => setSelectedBrand(e.target.value)}>
                    <option value="">All Brands</option>
                    {brands.map(brand => (
                        <option key={brand} value={brand}>{brand}</option>
                    ))}
                </select>
            </div>
            <div className="filter">
                <h3>Price</h3>
                <div className="price">
                    <input type="number" placeholder="min $" value={minPrice} onChange={(e) => setMinPrice(e.target.value)}/>
                    <input type="number" placeholder="max $"  value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)}/>
                </div>
            </div>
            <button className="apply" onClick={applyFilters}>
                Apply Filters
            </button>
            <div className="special">
                <button className="special-close">x</button>
                <h4>Special Deal</h4>
                <div className="timer">0:59:59</div>
            </div>
        </aside>

    )
}
export default Sidebar