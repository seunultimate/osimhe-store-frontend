import {useState} from "react";

function Products ({products, setProducts}) {
    const [name, setName] = useState("");
    const [quantity, setQuantity] = useState("");
    const [price, setPrice] = useState("");
    const [category, setCategory] = useState("");
    const [error, setError] = useState("");

    const handleAddProduct = () => {
        if (!name || !price || !category) {
            setError("Please fill in all fields");
            return;
        }
        const newProducts = {
            id: Date.now(),
            name,
            price,
            quantity,
            category,
        };
        setProducts([...products, newProducts]);
        setName("");
        setPrice("");
        setQuantity("")
        setCategory("");
    };
    const handleDelete = (id) =>{
        setProducts(products.filter(product => product.id !== id));
    };
    return(
        <div className="products-page">
            <h2>Product Management</h2>

            <div className="product-form">
                <h3>Add New Products</h3>
                {error && <p className="error-msg">{error}</p>}

                <input type="text" placeholder="Product Name" className="auth-input"
                       value={name} onChange={(e) => setName(e.target.value)}/>
                <input type="text" placeholder="Price(₦)" className="auth-input"
                value={price} onChange={(e) => setPrice(e.target.value)}/>
                <input type="number" placeholder="Quantity in Stock" className="auth-input"
                       value={quantity} onChange={(e) => setQuantity(e.target.value)}/>
                <select className="auth-input" value={category} onChange={(e) => setCategory(e.target.value)}>
                    <option value="">Select Category</option>
                    <option value="Physical">Physical Product</option>
                    <option value="Digital">Digital Product</option>
                </select>
                <button className="auth-btn" onClick={handleAddProduct}>
                    Add Product
                </button>
            </div>

            <div>
                <h3>All Products ({products.length})</h3>
                {products.length === 0 ? (
                    <p className="error-msg">No products yet. Add one above!</p>
                ) : (
                    products.map((product) => (
                        <div className="product-card" key={product.id}>
                        <div>
                            <h4>{product.name}</h4>
                            <p>₦{product.price} - Qty:{product.quantity} - {product.category}</p>
                        </div>
                            <button className="delete-btn"
                                onClick={() => handleDelete(product.id)}>
                                Delete
                            </button>
                       </div>
                    ))
                )}
            </div>
        </div>
    );
}
export default Products;