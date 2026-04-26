import React from 'react';
import { useCart } from '../context/CartContext';
import './Navbar.css';

interface NavbarProps {
  onOpenCart: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onOpenCart }) => {
  const { cartCount } = useCart();

  return (
    <nav className="navbar">
      <div className="container navbar-content">
        <div className="logo">
          Sticker<span>Stack</span>
        </div>
        <div className="nav-links">
          <a href="/">Shop</a>
          <button className="cart-btn" onClick={onOpenCart}>
            Cart <span className="cart-badge">{cartCount}</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
