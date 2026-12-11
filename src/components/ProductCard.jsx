import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import styles from './ProductCard.module.css';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  
  // Проверяем наличие (если stock <= 0, значит нет)
  const isOutOfStock = product.stock <= 0;

  const placeholder = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%23eee' width='200' height='200'/%3E%3Ctext fill='%23999' x='50%25' y='50%25' text-anchor='middle' font-size='16'%3ENo Image%3C/text%3E%3C/svg%3E";

  const handleAddToCart = () => {
    if (isOutOfStock) {
      alert('Этого товара сейчас нет в наличии! 😔');
      return;
    }
    addToCart(product);
  };

  return (
    <article className={`${styles.card} ${isOutOfStock ? styles.outOfStockCard : ''}`}>
      <Link to={`/product/${product.id}`} className={styles.imageWrapper}>
        <img 
          src={product.thumbnail || placeholder} 
          alt={product.title}
          onError={(e) => { e.target.src = placeholder; }} 
        />
        {isOutOfStock && <div className={styles.badge}>Нет в наличии</div>}
      </Link>
      
      <div className={styles.info}>
        <h3><Link to={`/product/${product.id}`}>{product.title}</Link></h3>
        <p className={styles.category}>{product.category}</p>
        
        <div className={styles.priceRow}>
          <p className={styles.price}>{product.price.toLocaleString('ru-RU')} ₽</p>
          {/* СТАТУС НАЛИЧИЯ ПОД ЦЕНОЙ */}
          <p className={isOutOfStock ? styles.stockOut : styles.stockIn}>
            {isOutOfStock ? 'Нет в наличии' : `В наличии: ${product.stock} шт.`}
          </p>
        </div>
        
        <button 
          onClick={handleAddToCart} 
          className={isOutOfStock ? styles.disabledBtn : styles.addBtn}
          disabled={isOutOfStock}
        >
          {isOutOfStock ? 'Нет в наличии' : 'В корзину'}
        </button>
      </div>
    </article>
  );
}