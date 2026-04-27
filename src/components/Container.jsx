import { useState } from "react";
import Header from "./components/Header"
import Footer from "./components/Footer"
export function Container() {
    const [pageType,SetPageType] = useState('tv')
    const [cart, SetCart] = useState({})
    return (
        <div classname="container">
            <Header
            pageType={pageType}
            SetPageType={SetPageType}
            cart={cart}/>
        <Footer />
        </div>
    )
}

