import {useNavigate, useLocation} from "react-router-dom";

function Sidebar() {
    const navigate = useNavigate();
    const location = useLocation();

    const menuItems=[
        { label: '📊 Dashboard', path: '/dashboard' },
        { label: '📦 Products', path: '/products' },
        { label: '👥 Customers', path: '/customers' },
        { label: '💰 Sales', path: '/sales' },
        {label: '📊 Analytics', path: '/analytics'}
    ]
    return (
        <div className="sidebar">
            <div className="sidebar-logo">
            Osimhe Store
            </div>
            <ul className="sidebar-menu">
                {menuItems.map(item =>(
                <li key={item.path}
                    className={location.pathname === item.path ? "active" : ""}
                    onClick={() => navigate(item.path)}>
                    {item.label}
                </li>
                ))}
            </ul>
            <button className="sidebar-logout" onClick={() => navigate('/')}>
                🚪 Logout
            </button>
        </div>
    )
}
export default Sidebar;