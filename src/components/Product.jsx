import { useNavigate } from "react-router-dom"
import guitar from "../images/guitar.jpg"
import Footer from "./Footer"
import Header from "./Header"

function Product(){
    const navigate=useNavigate();

    const handleAddToCart=()=>{
        const isLoggedIn= localStorage.getItem("isLoggedIn");
        if(isLoggedIn=="true"){
            navigate("/cart");
        }
        else{
            alert("Please Login first!");
            navigate("/login");
        }
    };
    return(
        <>
        <div className="products">
            <div className="product">
                <img src={guitar} alt="product1"></img>
                <h3>Guitar</h3>
                <p>Rs.75,000</p>
                <button onClick={handleAddToCart}>AddtoCart</button>
            </div>
            <div className="product">
                <img src={guitar} alt="product2"></img>
                <h3>Guitar</h3>
                <p>Rs.70,000</p>
                <button onClick={handleAddToCart}>AddtoCart</button>
            </div>
            <div className="product">
                <img src={guitar} alt="product3"></img>
                <h3>Guitar</h3>
                <p>Rs.80,000</p>
                <button onClick={handleAddToCart}>AddtoCart</button>
            </div>
        </div>
        <Header/>
        <Footer/>
        </>
    )
}

export default Product