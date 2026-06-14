import { Link } from 'react-router-dom';
import { categories } from '../data/products';

const Categories = () => {
  return (
    <div className="min-h-screen pt-32 bg-gray-50 dark:bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-8 text-gray-900 dark:text-dark-100">Categories</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/category/${cat.slug}`}
              className="group p-6 bg-white dark:bg-dark-800 rounded-2xl border border-gray-200 dark:border-dark-700 hover:border-anime-300 dark:hover:border-anime-600 transition-all duration-200 hover:shadow-lg"
            >
              <div className="text-4xl mb-3">{cat.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-dark-100 mb-1">{cat.name}</h3>
              <p className="text-sm text-gray-600 dark:text-dark-400 mb-4">{cat.description}</p>
              <span className="text-anime-600 dark:text-anime-400 font-medium">Explore →</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Categories;
