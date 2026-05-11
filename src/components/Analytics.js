import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, PieChart, Pie, Cell, Legend, ResponsiveContainer } from 'recharts';

function Analytics({sales, products}) {
    const salesData = sales.map((sale, index) =>({
        name: sale.product,
            revenue: sale.total,
    }));
    const categoryCount = products.reduce((acc, product) => {
        acc[product.category] = (acc[product.category] || 0) + 1;
        return acc;
    }, {});

    const pieData = Object.keys(categoryCount).map(key => ({
        name: key,
        value: categoryCount[key],
    }));

    const COLORS = ['#27ae60', '#2c3e50', '#f39c12', '#e74c3c'];
    return (
        <div className="analytics-page">
            <h2>Analytics & Reports</h2>
            <div className="chart-container">
                <div className="chart-box">
                    <h3>Revenue per Sale</h3>
                    {sales.length === 0 ? (
                        <p className="empty-msg">No sales data yet</p>
                    ) : (
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={salesData}>
                                <CartesianGrid strokeDasharray="3 3"/>
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip formatter={(value) => `₦${value.toLocaleString()}`}/>
                                <Bar dataKey="revenue" file="27ae60" radius={[6, 6, 0, 0]} />

                            </BarChart>

                        </ResponsiveContainer>
                    )}
                </div>

                <div className="chart-box">
                    <h3>Products by Category</h3>
                    {products.length === 0 ? (
                        <p className="empty-msg">No products data yet</p>
                    ) : (
                        <ResponsiveContainer width="100%" height={300}>
                            <PieChart>
                                <Pie
                                    data={pieData}
                                    cx="50%"
                                    cy="50%"
                                    outerRadius={100}
                                    dataKey="value"
                                    label={({name, percent}) =>
                                        `${name} ${(percent * 100).toFixed(0)}%`
                                }
                                >
                                    {pieData.map((entry, index) => (
                                        <Cell key={index} fill={COLORS[index % COLORS.length]}/>
                                    ))}
                                </Pie>
                                <Legend />
                                <Tooltip/>
                            </PieChart>
                        </ResponsiveContainer>
                    )}
                </div>
            </div>
        </div>
    )
}
export default Analytics;