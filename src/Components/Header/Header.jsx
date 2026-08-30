import './Header.css';
import logo from '../../assets/logo.png'; 

const Header = () => {
    return (
        <header className="header">
            <div className="logo-container">
                <img src={logo} className="logo-icon" />
                <h1 className="logo">Курсы по JavaScript и React</h1>
            </div>
            <nav className="nav">
                <a href="#" className="nav-link">Каталог</a>
                <a href="#" className="nav-link">О нас</a>
                <a href="#" className="nav-link">Контакты</a>
            </nav>
        </header>
    );
};

export default Header;