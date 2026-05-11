import {useState} from 'react';

function Customers ({customers, setCustomers}) {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [error, setError] = useState('');

    const handleAddCustomer = () => {
        if (!name || !email || !phone) {
            setError('Please fill in all required fields.');
            return;
        }
        const newCustomer = {
            id: Date.now(),
            name,
            email,
            phone,
        };
        setCustomers([...customers, newCustomer]);
        setName('');
        setEmail('');
        setPhone('');
        setError('');
    };
    const handleDelete =(id) =>{
        setCustomers(customers.filter(customer => customer.id !== id));
    };
    return(
        <div className="products-page">
            <h2>Customer Management</h2>

            <div className="product-form">
                <h3>Add New Customer</h3>
                {error && <p className="error-msg">{error}</p>}
                <input type="text" placeholder="Full Name" className="auth-input"
                       value={name} onChange={(e) => setName(e.target.value)}/>
                <input type="email" placeholder="Email Address" className="auth-input"
                value={email} onChange={(e) => setEmail(e.target.value)}/>
                <input type="tel" placeholder="Phone Number" className="auth-input"
                       value={phone} onChange={(e) => setPhone(e.target.value)}/>
                <button className="auth-btn" onClick={handleAddCustomer}>Add Customer</button>
            </div>

            <div className="product-list">
                <h3>All Customers({customers.length})</h3>
                {customers.length === 0 ? (
                    <p className="empty-msg">No customers yet. Add one above!</p>
                ) : (
                    customers.map(customer => (
                        <div className="product-card" key={customer.id}>
                            <div>
                            <h4>{customer.name}</h4>
                            <p>{customer.email} - {customer.phone}</p>
                        </div>
                        <button className="delete-btn" onClick={() => handleDelete(customer.id)}>
                    Delete
                        </button>
                        </div>
                    ))
                )}
            </div>
        </div>

    );
}
export default Customers