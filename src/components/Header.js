import { Link } from "react-router-dom";
import '../styles/header.css'
function Header(){
    return (
      <header>
        <div className="container">
          <div className="logo">
            <Link to="/">Trang thong tin</Link>
          </div>
          <nav className="nav">
            <Link to="/">Trang chu</Link>
            <Link to="/about">Gio thieu</Link>
            <Link to="/news">Tin tuc</Link>
            <Link to="/contact">Liên hệ</Link>
          </nav>
        </div>
      </header>
    );
}
export default Header