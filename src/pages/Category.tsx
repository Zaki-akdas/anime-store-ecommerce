import { Link, useParams } from 'react-router-dom';
import { useEffect, useMemo, useState } from 'react';
import { gsap } from 'gsap';
import { products } from '../data/products';
import type { Product } from '../types';
import { formatPriceINR } from '../utils/currency';
const categories = Array.from(new Set(products.map(p => p.category))).map(c => ({ slug: c.slug, name: c.name, description: c.description }));

const Category = () => {
  const { categorySlug } = useParams();
  const [sort, setSort] = useState<'name' | 'price' | 'rating'>('name');

  const category = useMemo(() => categories.find(c => c.slug === categorySlug), [categorySlug]);

  const items: Product[] = useMemo(() => {
    const filtered = products.filter(p => p.category.slug === categorySlug);
    const sorted = [...filtered].sort((a, b) => {
      if (sort === 'price') return a.price - b.price;
      if (sort === 'rating') return b.rating - a.rating;
      return a.name.localeCompare(b.name);
    });
    return sorted;
  }, [categorySlug, sort]);

  useEffect(() => {
    gsap.fromTo(
      '.cat-card',
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.4, stagger: 0.04 }
    );
  }, [items]);

  return (
    <div className="min-h-screen pt-32 bg-gray-50 dark:bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-dark-100">
              {category?.name || 'Category'}
            </h1>
            {category?.description && (
              <p className="text-gray-600 dark:text-dark-400 mt-2">{category.description}</p>
            )}
          </div>
          <div>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as any)}
              className="px-4 py-2 bg-white dark:bg-dark-800 border border-gray-300 dark:border-dark-600 rounded-xl text-gray-900 dark:text-dark-100"
            >
              <option value="name">Sort: Name</option>
              <option value="price">Sort: Price</option>
              <option value="rating">Sort: Rating</option>
            </select>
          </div>
        </div>

        {items.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-600 dark:text-dark-400">No products found in this category.</p>
            <Link to="/products" className="inline-block mt-4 px-6 py-3 bg-anime-600 hover:bg-anime-700 text-white rounded-xl transition-colors">Browse All Products</Link>
          </div>
        ) : (
          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((p) => (
              <Link key={p.id} to={`/products/${p.slug}`} className="cat-card group bg-white dark:bg-dark-800 rounded-2xl border border-gray-200 dark:border-dark-700 hover:border-anime-300 dark:hover:border-anime-600 transition-all duration-200 overflow-hidden">
                <div className="relative">
                  <img src={p.images[0]} alt={p.name} className="w-full h-56 object-contain bg-gray-50 dark:bg-dark-700 group-hover:scale-105 transition-transform duration-300" />
                  {p.isOnSale && (
                    <span className="absolute top-3 left-3 bg-red-600 text-white text-xs px-2 py-1 rounded-full">Sale</span>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 dark:text-dark-100 mb-2 line-clamp-2 group-hover:text-anime-600 dark:group-hover:text-anime-400 transition-colors">{p.name}</h3>
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-gray-900 dark:text-dark-100">{formatPriceINR(p.price)}</span>
                    {p.originalPrice && (
                      <span className="text-sm text-gray-500 dark:text-dark-500 line-through">{formatPriceINR(p.originalPrice)}</span>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Category;
