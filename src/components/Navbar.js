import {useNavigate} from 'react-router-dom';

function Navbar () {
    const navigate = useNavigate();
    return(
        <nav className="navbar">
            <div className="logo">Osimhe store</div>
                <ul className="nav-links">
                    <li onClick={()=> navigate('/')}>Home</li>
                    <li>About</li>
                    <li>Contact</li>
                </ul>
           <button className="nav-btn" onClick={()=> navigate('/login')}>Login</button>
        </nav>
    );
}
export default Navbar;