import { Link } from "react-router-dom";

function Navbar({ darkMode, handleThemeChange }) {

    return (

        <nav>

            <div className="nav-title">
                My Weather
            </div>

            <div className="nav-links">

                <Link to="/">
                    Home
                </Link>

                <Link to="/about">
                    About
                </Link>

                <Link to="/contact">
                    Contact
                </Link>

                <button
                    className="theme-button"
                    onClick={handleThemeChange}
                >
                    {darkMode ? "☀" : "☾"}
                </button>

            </div>

        </nav>
    );
}

export default Navbar;