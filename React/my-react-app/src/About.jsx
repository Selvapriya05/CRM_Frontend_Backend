
import { useState } from "react";

function About() {

    const [page, setPage] = useState("food");
    const [cart, setCart] = useState([]);

    const foodItems = [
        { id: 1, name: "Burger", price: 149, image: "🍔" },
        { id: 2, name: "Pizza", price: 299, image: "🍕" },
        { id: 3, name: "Biryani", price: 199, image: "🍛" },
        { id: 4, name: "Sandwich", price: 99, image: "🥪" },
        { id: 5, name: "French Fries", price: 89, image: "🍟" },
        { id: 6, name: "Dosa", price: 80, image: "🥞" },
        { id: 7, name: "Idli", price: 50, image: "🍘" },
        { id: 8, name: "Noodles", price: 150, image: "🍜" },
        { id: 9, name: "Pasta", price: 180, image: "🍝" },
        { id: 10, name: "Ice Cream", price: 70, image: "🍨" },
        { id: 11, name: "Cake", price: 120, image: "🍰" },
        { id: 12, name: "Juice", price: 60, image: "🥤" }
    ];

    const dressItems = [
        { id: 1, name: "Kurti", price: 599, image: "👗" },
        { id: 2, name: "Saree", price: 999, image: "🥻" },
        { id: 3, name: "Top", price: 499, image: "👚" },
        { id: 4, name: "Jeans", price: 899, image: "👖" },
        { id: 5, name: "Shirt", price: 699, image: "👔" },
        { id: 6, name: "T-Shirt", price: 399, image: "👕" },
        { id: 7, name: "Frock", price: 799, image: "👗" },
        { id: 8, name: "Jacket", price: 1299, image: "🧥" },
        { id: 9, name: "Shorts", price: 449, image: "🩳" },
        { id: 10, name: "Lehenga", price: 1999, image: "👘" },
        { id: 11, name: "Hoodie", price: 899, image: "🧥" },
        { id: 12, name: "Skirt", price: 549, image: "👗" }
    ];

    const items = page === "food" ? foodItems : dressItems;

    const addToCart = (item) => {
        setCart([...cart, item]);
        alert(item.name + " added to cart!");
    };

    return (
        <div className="app">

            <h1>Welcome to My Shopping Application 🛍️</h1>

            <div className="shop-buttons">

                <button onClick={() => setPage("food")}>
                    🍔 Food Website
                </button>

                <button onClick={() => setPage("dress")}>
                    👗 Dress Website
                </button>

            </div>

            <h2>
                {page === "food"
                    ? "🍔 Sri Food Restaurant"
                    : "👗 Sri Fashion Store"}
            </h2>

            <p>
                {page === "food"
                    ? "Delicious food at affordable prices!"
                    : "Explore the latest fashion collection!"}
            </p>

            <h3 className="cart-count">
                🛒 Cart Items: {cart.length}
            </h3>

            <div className="products">

                {items.map((item) => (

                    <div className="card" key={item.id}>

                        <div className="product-image">
                            {item.image}
                        </div>

                        <h3>{item.name}</h3>

                        <p>₹{item.price}</p>

                        <button
                            onClick={() => addToCart(item)}
                            className="add-cart"
                        >
                            Add to Cart
                        </button>

                    </div>

                ))}

            </div>

        </div>
    );
}

export default About;
