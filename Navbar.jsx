import  (usestate)  from 'react';
import './Navbar.css';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
        <h2 className="logo">STACKLY</h2>

        <ul className={menuOpen ? "nav-links open" : "nav-links"}>
            <li>Home </li>
            <li>About </li>
            <li>Services </li>
            <li>Contact </li>   
        </ul>

        <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
        </button>
    </nav>
  );
}
export default Navbar;