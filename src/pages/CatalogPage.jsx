import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { fetchProducts } from '../api/productsApi';
import ProductCard from '../components/ProductCard';
import styles from './CatalogPage.module.css';

export default function CatalogPage() {
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get('category') || 'all';
  const search = searchParams.get('search') || '';
  const minPrice = searchParams.get('min') || '';
  const maxPrice = searchParams.get('max') || '';
  const inStock = searchParams.get('inStock') === 'true';

  useEffect(() => {
    const controller = new AbortController();
    fetchProducts('', { signal: controller.signal })
      .then(data => {
        //  Выбираем случайные 3-5 товаров "
        const modifiedProducts = [...data];
        
        // Выбираем случайное количество (от 3 до 5)
        const outOfStockCount = Math.floor(Math.random() * 3) + 3; 
        
        // Перемешиваем индексы )
        const indices = Array.from({ length: modifiedProducts.length }, (_, i) => i);
        for (let i = indices.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [indices[i], indices[j]] = [indices[j], indices[i]];
        }
        
        //  первые 3-5 индексов обнуляем остаток
        const outOfStockIndices = indices.slice(0, outOfStockCount);
        
        outOfStockIndices.forEach(idx => {
          modifiedProducts[idx] = { ...modifiedProducts[idx], stock: 0 };
        });
        
        setAllProducts(modifiedProducts);
        setLoading(false);
      })
      .catch(() => setLoading(false));
    return () => controller.abort();
  }, []);

  const categories = useMemo(() => {
    const cats = allProducts.map(p => p.category);
    return ['all', ...new Set(cats)];
  }, [allProducts]);

  const filteredProducts = useMemo(() => {
    return allProducts.filter(p => {
      const matchSearch = p.title.toLowerCase().includes(search.toLowerCase());
      const matchCategory = category === 'all' || p.category === category;
      
      const min = minPrice ? Number(minPrice) : 0;
      const max = maxPrice ? Number(maxPrice) : Infinity;
      const matchPrice = p.price >= min && p.price <= max;
      
      const matchStock = inStock ? p.stock > 0 : true;

      return matchSearch && matchCategory && matchPrice && matchStock;
    });
  }, [allProducts, search, category, minPrice, maxPrice, inStock]);

  const updateParam = (key, value) => {
    const newParams = new URLSearchParams(searchParams);
    if (value) newParams.set(key, value);
    else newParams.delete(key);
    setSearchParams(newParams);
  };

  return (
    <div>
      {!loading && (
        <div className={styles.categories}>
          {categories.map(cat => (
            <button 
              key={cat} 
              className={`${styles.catBtn} ${category === cat ? styles.active : ''}`}
              onClick={() => updateParam('category', cat === 'all' ? '' : cat)}
            >
              {cat === 'all' ? 'Все товары' : cat}
            </button>
          ))}
        </div>
      )}

      <div className={styles.filters}>
        <input 
          type="text" 
          placeholder="Поиск..." 
          value={search} 
          onChange={e => updateParam('search', e.target.value)} 
        />
        <div className={styles.priceRange}>
          <input type="number" placeholder="Цена от" value={minPrice} onChange={e => updateParam('min', e.target.value)} />
          <input type="number" placeholder="до" value={maxPrice} onChange={e => updateParam('max', e.target.value)} />
        </div>
        <label className={styles.checkbox}>
          <input type="checkbox" checked={inStock} onChange={e => updateParam('inStock', e.target.checked ? 'true' : '')} />
          Только в наличии
        </label>
      </div>

      {minPrice && maxPrice && Number(minPrice) > Number(maxPrice) && (
        <p className={styles.error}>Цена "от" не может быть больше цены "до"</p>
      )}

      {loading ? (
        <p>Загрузка каталога...</p>
      ) : (
        <div className={styles.grid}>
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
          {filteredProducts.length === 0 && <p>Ничего не найдено</p>}
        </div>
      )}
    </div>
  );
}