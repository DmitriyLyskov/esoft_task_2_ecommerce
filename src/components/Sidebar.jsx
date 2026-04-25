import "./Sidebar.css"
function Sidebar( {products} ) {
        const tvs = products.filter(p => p.category === 'tv')
        const brands = [...new Set(tvs.map(p => p.brand))]
        return (
        <aside className="sidebar">
            <div className="title">
                Filters
            </div>
            <div className="filter">
                <h3>Brand</h3>
                <select className="select">
                    <option>All Brands</option>
                    {brands.map(brand => (
                        <option key={brand}>{brand}</option>
                    ))}
                </select>
            </div>
            <div className="filter">
                <h3>Price</h3>
                <div className="price">
                    <input type="number" placeholder="min $"/>
                    <input type="number" placeholder="max $"/>
                </div>
            </div>
            <button className="apply">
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