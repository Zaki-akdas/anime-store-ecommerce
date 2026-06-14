import { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { gsap } from 'gsap';
import { 
  Search, 
  ShoppingCart, 
  Heart, 
  User, 
  Menu, 
  X, 
  Sun, 
  Moon,
  LogOut,
  Settings,
  Package,
  ChevronDown,
  Shield
} from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const headerRef = useRef<HTMLDivElement>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  
  const { 
    darkMode, 
    toggleDarkMode, 
    toggleCart, 
    wishlist, 
    user, 
    setUser,
    cartItemCount 
  } = useAppStore();

  // Professional navigation items (separated from logo)
  const navItems = [
    { name: 'Products', path: '/products' },
    { name: 'Categories', path: '/categories' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  useEffect(() => {
    // Smooth entrance animation
    if (headerRef.current) {
      gsap.fromTo(headerRef.current, 
        { y: -20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' }
      );
    }
  }, []);

  useEffect(() => {
    // Close user menu when clicking outside
    const handleClickOutside = (event: MouseEvent) => {
      if (userMenuOpen && !headerRef.current?.contains(event.target as Node)) {
        setUserMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [userMenuOpen]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
    }
  };

  const handleLogout = () => {
    setUser(null);
    setUserMenuOpen(false);
    navigate('/');
  };

  const toggleUserMenu = () => {
    setUserMenuOpen(!userMenuOpen);
  };

  return (
    <>
      {/* Ultra-Professional Header */}
      <header 
        ref={headerRef}
        className="fixed top-0 left-0 right-0 z-50 bg-white/95 dark:bg-neutral-900/95 backdrop-blur-xl border-b border-neutral-200 dark:border-neutral-700 shadow-sm transition-all duration-300"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
            {/* Logo Section */}
            <div className="flex items-center">
              <Link 
                to="/" 
                className="flex items-center group"
              >
                <div className="relative">
                  {/* AAPEX Logo from webimage folder */}
                  <img 
                    src="/images/webimage/logo.png" 
                    alt="AAPEX" 
                    className="w-14 h-14 object-contain group-hover:scale-105 transition-all duration-300"
                  />
                </div>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-1">
              <Link
                to="/"
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  location.pathname === '/' 
                    ? 'text-accent-600 dark:text-accent-400 bg-accent-50 dark:bg-accent-900/30' 
                    : 'text-neutral-700 dark:text-neutral-300 hover:text-accent-600 dark:hover:text-accent-400 hover:bg-neutral-100 dark:hover:bg-neutral-800'
                }`}
              >
                Home
              </Link>
              
              {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                
                return (
                  <Link
                    key={item.name}
                    to={item.path}
                    className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                      isActive 
                        ? 'text-accent-600 dark:text-accent-400 bg-accent-50 dark:bg-accent-900/30' 
                        : 'text-neutral-700 dark:text-neutral-300 hover:text-accent-600 dark:hover:text-accent-400 hover:bg-neutral-100 dark:hover:bg-neutral-800'
                    }`}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </nav>

            {/* Search Bar (Desktop) */}
            <div className="hidden md:flex flex-1 max-w-md mx-8">
              <form onSubmit={handleSearchSubmit} className="relative w-full">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 dark:text-dark-400" />
                <input
                  type="text"
                  placeholder="Search anime products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-100 dark:bg-dark-700 border border-gray-200 dark:border-dark-600 rounded-xl text-gray-900 dark:text-dark-100 placeholder-gray-500 dark:placeholder-dark-400 focus:border-anime-500 dark:focus:border-anime-400 focus:ring-2 focus:ring-anime-500/20 focus:outline-none transition-all duration-200"
                />
              </form>
            </div>

            {/* Header Actions */}
            <div className="flex items-center space-x-2">
              
              {/* Dark Mode Toggle */}
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  toggleDarkMode();
                }}
                className="p-2.5 text-gray-600 dark:text-dark-300 hover:text-gray-900 dark:hover:text-dark-100 hover:bg-gray-100 dark:hover:bg-dark-700 rounded-xl transition-all duration-200 group"
                title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                {darkMode ? (
                  <Sun className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
                ) : (
                  <Moon className="w-5 h-5 group-hover:-rotate-12 transition-transform duration-300" />
                )}
              </button>

              {/* Wishlist */}
              <Link
                to="/wishlist"
                className="relative p-2.5 text-gray-600 dark:text-dark-300 hover:text-gray-900 dark:hover:text-dark-100 hover:bg-gray-100 dark:hover:bg-dark-700 rounded-xl transition-all duration-200 group"
                title="Wishlist"
              >
                <Heart className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" />
                {wishlist.length > 0 && (
                  <div className="absolute -top-1 -right-1 w-5 h-5 bg-danger-500 rounded-full flex items-center justify-center animate-pulse-glow">
                    <span className="text-xs font-bold text-white">{wishlist.length}</span>
                  </div>
                )}
              </Link>

              {/* Cart */}
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  toggleCart();
                }}
                className="relative p-2.5 text-gray-600 dark:text-dark-300 hover:text-gray-900 dark:hover:text-dark-100 hover:bg-gray-100 dark:hover:bg-dark-700 rounded-xl transition-all duration-200 group"
                title="Shopping Cart"
              >
                <ShoppingCart className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" />
                {cartItemCount > 0 && (
                  <div className="absolute -top-1 -right-1 w-5 h-5 bg-anime-500 rounded-full flex items-center justify-center animate-pulse-glow">
                    <span className="text-xs font-bold text-white">{cartItemCount}</span>
                  </div>
                )}
              </button>

              {/* User Account */}
              {user ? (
                <div className="relative">
                  <button
                    onClick={toggleUserMenu}
                    className="flex items-center space-x-2 p-2 text-gray-600 dark:text-dark-300 hover:text-gray-900 dark:hover:text-dark-100 hover:bg-gray-100 dark:hover:bg-dark-700 rounded-xl transition-all duration-200 group"
                  >
                    {user.avatar ? (
                      <img 
                        src={user.avatar} 
                        alt={user.name}
                        className="w-8 h-8 rounded-full object-cover ring-2 ring-anime-500/20 group-hover:ring-anime-500/40 transition-all duration-200"
                      />
                    ) : (
                      <div className="w-8 h-8 bg-gradient-to-br from-anime-500 to-accent-500 rounded-full flex items-center justify-center group-hover:shadow-anime transition-all duration-200">
                        <User className="w-4 h-4 text-white" />
                      </div>
                    )}
                    <ChevronDown className="w-4 h-4 group-hover:rotate-180 transition-transform duration-200" />
                  </button>

                  {/* User Dropdown */}
                  {userMenuOpen && (
                    <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-dark-800 rounded-2xl shadow-dark-lg dark:shadow-anime border border-gray-200 dark:border-dark-700 py-2 z-50 animate-scale-in">
                      <div className="px-4 py-3 border-b border-gray-100 dark:border-dark-700">
                        <p className="text-sm font-bold text-gray-900 dark:text-dark-100">{user.name}</p>
                        <p className="text-sm text-gray-500 dark:text-dark-400">{user.email}</p>
                        <div className="flex items-center mt-2">
                          <Shield className="w-4 h-4 text-anime-500 mr-1" />
                          <span className="text-xs font-medium text-anime-600 dark:text-anime-400">Premium Member</span>
                        </div>
                      </div>
                      
                      <Link
                        to="/account"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center px-4 py-3 text-sm text-gray-700 dark:text-dark-300 hover:bg-gray-50 dark:hover:bg-dark-700 transition-colors"
                      >
                        <User className="w-4 h-4 mr-3 text-gray-400 dark:text-dark-400" />
                        My Account
                      </Link>
                      
                      <Link
                        to="/orders"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center px-4 py-3 text-sm text-gray-700 dark:text-dark-300 hover:bg-gray-50 dark:hover:bg-dark-700 transition-colors"
                      >
                        <Package className="w-4 h-4 mr-3 text-gray-400 dark:text-dark-400" />
                        Orders
                      </Link>
                      
                      <Link
                        to="/settings"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center px-4 py-3 text-sm text-gray-700 dark:text-dark-300 hover:bg-gray-50 dark:hover:bg-dark-700 transition-colors"
                      >
                        <Settings className="w-4 h-4 mr-3 text-gray-400 dark:text-dark-400" />
                        Settings
                      </Link>
                      
                      <div className="border-t border-gray-100 dark:border-dark-700 mt-2 pt-2">
                        <button
                          onClick={handleLogout}
                          className="flex items-center w-full px-4 py-3 text-sm text-danger-600 dark:text-danger-400 hover:bg-danger-50 dark:hover:bg-danger-900/20 transition-colors"
                        >
                          <LogOut className="w-4 h-4 mr-3" />
                          Sign Out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  <Link
                    to="/login"
                    className="px-4 py-2 text-sm font-semibold text-gray-700 dark:text-dark-300 hover:text-gray-900 dark:hover:text-dark-100 hover:bg-gray-100 dark:hover:bg-dark-700 rounded-xl transition-all duration-200"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/register"
                    className="px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-anime-500 to-accent-500 hover:from-anime-600 hover:to-accent-600 rounded-xl shadow-anime hover:shadow-anime-lg transform hover:scale-105 transition-all duration-200"
                  >
                    Sign Up
                  </Link>
                </div>
              )}

              {/* Mobile Menu Toggle */}
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  toggleMobileMenu();
                }}
                className="lg:hidden p-2.5 text-gray-600 dark:text-dark-300 hover:text-gray-900 dark:hover:text-dark-100 hover:bg-gray-100 dark:hover:bg-dark-700 rounded-xl transition-all duration-200"
              >
                {isMobileMenuOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={toggleMobileMenu}
          ></div>
          
          {/* Menu Panel */}
          <div className="absolute top-16 left-0 right-0 bg-white dark:bg-dark-800 border-b border-gray-200 dark:border-dark-700 shadow-dark-lg animate-slide-down">
            <div className="max-w-7xl mx-auto px-4 py-6">
              
              {/* Mobile Search */}
              <div className="mb-6">
                <form onSubmit={handleSearchSubmit} className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 dark:text-dark-400" />
                  <input
                    type="text"
                    placeholder="Search anime products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-gray-100 dark:bg-dark-700 border border-gray-200 dark:border-dark-600 rounded-xl text-gray-900 dark:text-dark-100 placeholder-gray-500 dark:placeholder-dark-400 focus:border-anime-500 dark:focus:border-anime-400 focus:ring-2 focus:ring-anime-500/20 focus:outline-none transition-all duration-200"
                  />
                </form>
              </div>

              {/* Mobile Navigation */}
              <nav className="space-y-2 mb-6">
                {/* Home Link */}
                <Link
                  to="/"
                  onClick={toggleMobileMenu}
                  className={`block py-3 px-4 rounded-xl font-semibold transition-all duration-200 ${
                    location.pathname === '/' 
                      ? 'text-anime-600 dark:text-anime-400 bg-anime-50 dark:bg-anime-900/30' 
                      : 'text-gray-700 dark:text-dark-300 hover:text-anime-600 dark:hover:text-anime-400 hover:bg-gray-100 dark:hover:bg-dark-700'
                  }`}
                >
                  Home
                </Link>
                
                {navItems.map((item) => {
                  const isActive = location.pathname === item.path;
                  
                  return (
                    <Link
                      key={item.name}
                      to={item.path}
                      onClick={toggleMobileMenu}
                      className={`block py-3 px-4 rounded-xl font-semibold transition-all duration-200 ${
                        isActive 
                          ? 'text-anime-600 dark:text-anime-400 bg-anime-50 dark:bg-anime-900/30' 
                          : 'text-gray-700 dark:text-dark-300 hover:text-anime-600 dark:hover:text-anime-400 hover:bg-gray-100 dark:hover:bg-dark-700'
                      }`}
                    >
                      {item.name}
                    </Link>
                  );
                })}
              </nav>

              {/* Mobile User Section */}
              <div className="pt-6 border-t border-gray-200 dark:border-dark-700">
                {user ? (
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3 p-4 bg-gradient-to-r from-anime-50 to-accent-50 dark:from-anime-900/20 dark:to-accent-900/20 rounded-xl border border-anime-200 dark:border-anime-800">
                      {user.avatar ? (
                        <img 
                          src={user.avatar} 
                          alt={user.name}
                          className="w-12 h-12 rounded-full object-cover ring-2 ring-anime-500/20"
                        />
                      ) : (
                        <div className="w-12 h-12 bg-gradient-to-br from-anime-500 to-accent-500 rounded-full flex items-center justify-center">
                          <User className="w-6 h-6 text-white" />
                        </div>
                      )}
                      <div>
                        <p className="font-bold text-gray-900 dark:text-dark-100">{user.name}</p>
                        <div className="flex items-center">
                          <Shield className="w-3 h-3 text-anime-500 mr-1" />
                          <p className="text-sm font-medium text-anime-600 dark:text-anime-400">Premium Member</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Link
                        to="/account"
                        onClick={toggleMobileMenu}
                        className="flex items-center py-3 px-4 text-gray-700 dark:text-dark-300 hover:bg-gray-100 dark:hover:bg-dark-700 rounded-xl transition-colors"
                      >
                        <User className="w-5 h-5 mr-3 text-gray-400 dark:text-dark-400" />
                        My Account
                      </Link>
                      
                      <Link
                        to="/orders"
                        onClick={toggleMobileMenu}
                        className="flex items-center py-3 px-4 text-gray-700 dark:text-dark-300 hover:bg-gray-100 dark:hover:bg-dark-700 rounded-xl transition-colors"
                      >
                        <Package className="w-5 h-5 mr-3 text-gray-400 dark:text-dark-400" />
                        Orders
                      </Link>
                      
                      <button
                        onClick={() => {
                          handleLogout();
                          toggleMobileMenu();
                        }}
                        className="flex items-center w-full py-3 px-4 text-danger-600 dark:text-danger-400 hover:bg-danger-50 dark:hover:bg-danger-900/20 rounded-xl transition-colors"
                      >
                        <LogOut className="w-5 h-5 mr-3" />
                        Sign Out
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <Link
                      to="/login"
                      onClick={toggleMobileMenu}
                      className="flex items-center justify-center w-full py-3 px-4 bg-gradient-to-r from-anime-500 to-accent-500 text-white font-bold rounded-xl hover:from-anime-600 hover:to-accent-600 shadow-anime transition-all duration-200"
                    >
                      <User className="w-5 h-5 mr-2" />
                      Sign In
                    </Link>
                    
                    <Link
                      to="/register"
                      onClick={toggleMobileMenu}
                      className="flex items-center justify-center w-full py-3 px-4 border-2 border-anime-500 text-anime-600 dark:text-anime-400 font-bold rounded-xl hover:bg-anime-50 dark:hover:bg-anime-900/20 transition-all duration-200"
                    >
                      Sign Up
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
