import { useNavigate } from 'react-router-dom'

function Dashboard ({products, customers, sales}) {
    const navigate = useNavigate();
    const totalRevenue = sales.reduce((sum, sale) => sum + sale.total, 0);

    return (
        <div className="dashboard">
            <div className="dashboard-header">
                <h1>Welcome to Osimhe Store 🛒</h1>
            </div>

            <div className="dashboard-cards">
                <div className="card" onClick={()=> navigate('/products')}>
                <h3>Total Products</h3>
                <p>{products.length}</p>
            </div>

            <div className="card" onClick={()=> navigate('/sales')}>
                <h3>Total Sales</h3>
                <p>{sales.length}</p>
            </div>

            <div className="card" onClick={()=> navigate('/sales')}>
                <h3>Revenue</h3>
                <p>₦{totalRevenue.toLocaleString()}</p>
            </div>

            <div className="card" onClick={()=> navigate('/customers')}>
                <h3>Customers</h3>
                <p>{customers.length}</p>
            </div>
            </div>
        </div>
    );
}
export default Dashboard ;