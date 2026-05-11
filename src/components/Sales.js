import { useState } from 'react';

function Sales({sales, setSales}) {
    const [product, setProduct] = useState('');
    const [quantity, setQuantity] = useState('');
    const [price, setPrice] = useState('');
    const [error, setError] = useState('');

    const handleAddSale = () => {
        if (!product || !quantity || !price) {
            setError('Please fill in all fields');
            return;
        }
        const newSale = {
            id: Date.now(),
            product,
            quantity: Number(quantity),
            price: Number(price),
            total: Number(quantity) * Number(price),
            date: new Date().toLocaleDateString(),
        };
        setSales([...sales, newSale]);
        setProduct('');
        setQuantity('');
        setPrice('');
        setError('');
    };

    const handleDelete = (id) => {
        setSales(sales.filter(sale => sale.id !== id));
    };

    const totalRevenue = sales.reduce((sum, sale) => sum + sale.total, 0);

    return (
        <div className="products-page">
            <h2>Sales & Transactions</h2>

            <div className="product-form">
                <h3>Record New Sale</h3>
                {error && <p className="error-msg">{error}</p>}
                <input type="text" placeholder="Product Name" className="auth-input"
                       value={product} onChange={(e) => setProduct(e.target.value)} />
                <input type="number" placeholder="Quantity" className="auth-input"
                       value={quantity} onChange={(e) => setQuantity(e.target.value)} />
                <input type="number" placeholder="Price per unit (₦)" className="auth-input"
                       value={price} onChange={(e) => setPrice(e.target.value)} />
                <button className="auth-btn" onClick={handleAddSale}>
                    Record Sale
                </button>
            </div>

            <div className="revenue-banner">
                <h3>Total Revenue: ₦{totalRevenue.toLocaleString()}</h3>
            </div>

            <div className="product-list">
                <h3>Sales History ({sales.length})</h3>
                {sales.length === 0 ? (
                    <p className="empty-msg">No sales recorded yet!</p>
                ) : (
                    sales.map(sale => (
                        <div className="product-card" key={sale.id}>
                            <div>
                                <h4>{sale.product}</h4>
                                <p>Qty: {sale.quantity} × ₦{sale.price} = <strong>₦{sale.total.toLocaleString()}</strong></p>
                                <p>Date: {sale.date}</p>
                            </div>
                            <button className="delete-btn"
                                    onClick={() => handleDelete(sale.id)}>
                                Delete
                            </button>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default Sales;