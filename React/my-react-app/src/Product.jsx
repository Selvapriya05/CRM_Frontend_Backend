
import { useState, useEffect } from "react";

function Product() {

    const [products, setProducts] = useState([]);
    const [name, setName] = useState("");
    const [price, setPrice] = useState("");

    const API = "http://localhost:1234/products";

    const getProducts = async () => {
        const response = await fetch(API);
        const data = await response.json();
        setProducts(data);
    };

    useEffect(() => {
        getProducts();
    }, []);

    const addProduct = async () => {
        await fetch(API, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: name,
                price: Number(price)
            })
        });

        setName("");
        setPrice("");
        getProducts();
    };

    return (
        <div>
            <h1>Product Management</h1>

            <input
                placeholder="Product Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            <input
                type="number"
                placeholder="Price"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
            />

            <button onClick={addProduct}>Add Product</button>

            <h2>Product List</h2>

            {products.map((p) => (
                <p key={p.id}>
                    {p.id} - {p.name} - ₹{p.price}
                </p>
            ))}
        </div>
    );
}

export default Product;
