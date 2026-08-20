import { NavLink } from 'react-router-dom';
import '../ui/Navbar.css';

function Navbar() {
    return (
        <nav className="navbar sticky-top navbar-expand-lg navbar-light bg-white bs-navbar">
            <div className="container-fluid">
                <NavLink to="/" className="navbar-brand bs-brand">BookSearch</NavLink>

                <button
                    type="button"
                    className="navbar-toggler"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarCollapse"
                    aria-controls="navbarCollapse"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse justify-content-center align-items-center" id="navbarCollapse">
                    <div className="navbar-nav mx-auto align-items-center text-lg-center">
                        <NavLink to="/" end className="nav-item nav-link px-4">Home</NavLink>
                        <NavLink to="/about" className="nav-item nav-link px-4">About</NavLink>
                        <NavLink to="/services" className="nav-item nav-link px-4">Services</NavLink>
                        <NavLink to="/portfolio" className="nav-item nav-link px-4">Portfolio</NavLink>
                        <NavLink to="/contact" className="nav-item nav-link px-4">Contact US</NavLink>
                    </div>

                    <div className="navbar-nav ms-auto">
                        <NavLink to="/search" className="nav-item nav-link bs-search-link">Search</NavLink>
                    </div>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
