const BASE_URL = 'https://dummyjson.com';

export async function fetchProducts(query = '', { signal } = {}) {
  const url = query
    ? `${BASE_URL}/products/search?q=${encodeURIComponent(query)}`
    : `${BASE_URL}/products`;
    
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error('Ошибка сети');
  const data = await res.json();
  return data.products;
}

export async function fetchProductById(id, { signal } = {}) {
  const res = await fetch(`${BASE_URL}/products/${id}`, { signal });
  if (!res.ok) throw new Error('Товар не найден');
  return res.json();
}