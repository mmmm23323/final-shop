import { Link, NavLink, Outlet } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import ScrollToTop from './ScrollToTop';
import styles from './Layout.module.css';

export default function Layout() {
  const { cart } = useCart();
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <Link to="/" className={styles.logo}>🛍️ TechShop</Link>
          <nav className={styles.nav}>
            <NavLink to="/" className={({isActive}) => isActive ? styles.active : ''}>Каталог</NavLink>
          
            <NavLink 
              to="/cart" 
              className={({isActive}) => `${styles.cartLink} ${isActive ? styles.active : ''}`}
            >
              <span>🛒 Корзина</span>
              {totalItems > 0 && <span className={styles.cartBadge}>{totalItems}</span>}
            </NavLink>
          </nav>
        </div>
      </header>
      
      <main className={styles.main}>
        <Outlet />
      </main>
      
      <footer className={styles.footer}>
        &copy; 2026 Итоговый проект
      </footer>

      <ScrollToTop />

      {totalItems > 0 && (
        <Link to="/cart" className={styles.floatingCart}>
          🛒 Перейти в корзину ({totalItems})
        </Link>
      )}
    </div>
  );
}
