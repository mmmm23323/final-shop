import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchProductById } from '../api/productsApi';
import { useCart } from '../context/CartContext';
import styles from './ProductDetailsPage.module.css';

export default function ProductDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    fetchProductById(id, { signal: controller.signal })
      .then(data => { setProduct(data); setLoading(false); })
      .catch(() => setLoading(false));
    return () => controller.abort();
  }, [id]);

  if (loading) return <p>Загрузка...</p>;
  if (!product) return <p>Товар не найден</p>;

  return (
    <div className={styles.details}>
      <button onClick={() => navigate(-1)} className={styles.backBtn}>← Назад</button>
      <div className={styles.content}>
        <img src={product.thumbnail} alt={product.title} />
        <div className={styles.info}>
          <h1>{product.title}</h1>
          <p className={styles.price}>{product.price.toLocaleString('ru-RU')} ₽</p>
          <p>{product.description}</p>
          <button onClick={() => addToCart(product)}>Добавить в корзину</button>
        </div>
      </div>
    </div>
  );
}