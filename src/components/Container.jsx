import { useState } from "react";
import Header from "../components/Header"
import Footer from "../components/Footer"
import {Content} from "../components/Content"
export function Container() {
    const [pageType,setPageType] = useState('tv')
    const [cart, setCart] = useState({})
    return (
        <div className="container">
            <Header
            pageType={pageType}
            setPageType={setPageType}
            cart={cart}/>
            <Content
                pageType={pageType}
                setPageType={setPageType}
                cart={cart}
                setCart={setCart}
                />
        <Footer />
        </div>
    )
}

