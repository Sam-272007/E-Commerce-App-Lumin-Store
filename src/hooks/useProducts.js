import { useState, useEffect } from 'react';
import api from '../services/api';

export const useProducts = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [productsRes, categoriesRes] = await Promise.all([
          api.get('/products?limit=100'),
          api.get('/products/categories')
        ]);
        
        const mappedProducts = productsRes.data.products.map(p => ({
          ...p,
          image: p.thumbnail,
          rating: {
            rate: p.rating,
            count: p.reviews?.length || p.stock || 50
          }
        }));
        
        const mappedCategories = categoriesRes.data.map(c => typeof c === 'string' ? c : c.slug);

        setProducts(mappedProducts);
        setCategories(['all', ...mappedCategories]);
        setError(null);
      } catch (err) {
        setError(err.message || 'Failed to fetch products');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return { products, categories, loading, error };
};
