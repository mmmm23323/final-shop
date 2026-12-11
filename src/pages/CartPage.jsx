import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import styles from './CartPage.module.css';

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, clearCart } = useCart();

  // Динамические расчеты через useMemo
  const totals = useMemo(() => {
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const discount = subtotal > 5000 ? subtotal * 0.1 : 0; // Скидка 10% от 5000
    const vat = (subtotal - discount) * 0.2; // НДС 20%
    const total = subtotal - discount + vat;
    return { subtotal, discount, vat, total };
  }, [cart]);

  if (cart.length === 0) {
    return <div className={styles.empty}>Корзина пуста. <Link to="/">Перейти в каталог</Link></div>;
  }

  return (
    <div className={styles.cart}>
      <h1>Корзина</h1>
      <div className={styles.items}>
        {cart.map(item => (
          <div key={item.id} className={styles.item}>
            <img src={item.thumbnail} alt={item.title} />
            <div className={styles.itemInfo}>
              <h3>{item.title}</h3>
              <p>{item.price.toLocaleString('ru-RU')} ₽</p>
            </div>
            <div className={styles.controls}>
              <button onClick={() => updateQuantity(item.id, -1)}>-</button>
              <span>{item.quantity}</span>
              <button onClick={() => updateQuantity(item.id, 1)}>+</button>
            </div>
            <button onClick={() => removeFromCart(item.id)} className={styles.remove}>✕</button>
          </div>
        ))}
      </div>

      <div className={styles.summary}>
        <div className={styles.row}><span>Подытог:</span> <span>{totals.subtotal.toLocaleString('ru-RU')} ₽</span></div>
        {totals.discount > 0 && <div className={styles.row}><span>Скидка (10%):</span> <span style={{color: 'var(--danger)'}}>-{totals.discount.toLocaleString('ru-RU')} ₽</span></div>}
        <div className={styles.row}><span>НДС (20%):</span> <span>{totals.vat.toLocaleString('ru-RU')} ₽</span></div>
        <div className={`${styles.row} ${styles.total}`}><span>Итого:</span> <span>{totals.total.toLocaleString('ru-RU')} ₽</span></div>
        
        <div className={styles.actions}>
          <button onClick={clearCart} className={styles.clear}>Очистить</button>
          <Link to="/checkout" className={styles.checkoutBtn}>Оформить заказ</Link>
        </div>
      </div>
    </div>
  );
}