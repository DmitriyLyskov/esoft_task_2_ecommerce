import { useState } from "react";
import Header from "./components/Header"
import Footer from "./components/Footer"
import Content from "./components/Content"
export function Container() {
    const [pageType,SetPageType] = useState('tv')
    const [cart, SetCart] = useState({})
    return (
        <div classname="container">
            <Header
            pageType={pageType}
            SetPageType={SetPageType}
            cart={cart}/>
            <Content
                pageType={pageType}
                SetPageType={SetPageType}
                cart={cart}
                SetCart={SetCart}
                />
        <Footer />
        </div>
    )
}

