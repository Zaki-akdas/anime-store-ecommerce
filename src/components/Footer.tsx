import { Link } from 'react-router-dom';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Facebook, 
  Twitter, 
  Instagram, 
  Youtube,
  Shield,
  Truck,
  RefreshCw,
  Heart,
  Star,
  ArrowRight
} from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white dark:bg-dark-900 border-t border-gray-200 dark:border-dark-700 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Content */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Company Info */}
          <div className="space-y-6">
            <div className="flex items-center">
              <img 
                src="/images/webimage/logo.png" 
                alt="AAPEX" 
                className="w-16 h-16 object-contain"
              />
            </div>
            
            <p className="text-gray-600 dark:text-dark-300 leading-relaxed text-sm">
              Your ultimate destination for anime merchandise, figures, manga, and collectibles. 
              Bringing Japanese culture to fans worldwide with authentic products and premium quality.
            </p>
            
            {/* Trust Badges */}
            <div className="grid grid-cols-2 gap-3 pt-4">
              <div className="flex items-center space-x-2 p-2 bg-gray-50 dark:bg-dark-800 rounded-lg">
                <Shield className="w-4 h-4 text-anime-500" />
                <span className="text-xs font-medium text-gray-700 dark:text-dark-300">Secure</span>
              </div>
              <div className="flex items-center space-x-2 p-2 bg-gray-50 dark:bg-dark-800 rounded-lg">
                <Truck className="w-4 h-4 text-anime-500" />
                <span className="text-xs font-medium text-gray-700 dark:text-dark-300">Fast Ship</span>
              </div>
              <div className="flex items-center space-x-2 p-2 bg-gray-50 dark:bg-dark-800 rounded-lg">
                <RefreshCw className="w-4 h-4 text-anime-500" />
                <span className="text-xs font-medium text-gray-700 dark:text-dark-300">Easy Returns</span>
              </div>
              <div className="flex items-center space-x-2 p-2 bg-gray-50 dark:bg-dark-800 rounded-lg">
                <Star className="w-4 h-4 text-anime-500" />
                <span className="text-xs font-medium text-gray-700 dark:text-dark-300">Top Rated</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex space-x-3 pt-2">
              <a
                href="https://www.facebook.com/saiyedsalimuddin07/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-gray-100 dark:bg-dark-800 hover:bg-anime-500 dark:hover:bg-anime-500 text-gray-600 dark:text-dark-300 hover:text-white rounded-xl transition-all duration-200 group"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </a>
              <a
                href="https://x.com/salimuddin07860"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-gray-100 dark:bg-dark-800 hover:bg-anime-500 dark:hover:bg-anime-500 text-gray-600 dark:text-dark-300 hover:text-white rounded-xl transition-all duration-200 group"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </a>
              <a
                href="https://www.instagram.com/iam_salimuddin_07/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-gray-100 dark:bg-dark-800 hover:bg-anime-500 dark:hover:bg-anime-500 text-gray-600 dark:text-dark-300 hover:text-white rounded-xl transition-all duration-200 group"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </a>
              <a
                href="#"
                className="p-3 bg-gray-100 dark:bg-dark-800 hover:bg-anime-500 dark:hover:bg-anime-500 text-gray-600 dark:text-dark-300 hover:text-white rounded-xl transition-all duration-200 group"
                aria-label="YouTube"
              >
                <Youtube className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-gray-900 dark:text-dark-100">Quick Links</h3>
            <nav className="space-y-3">
              <Link to="/" className="block text-gray-600 dark:text-dark-300 hover:text-anime-600 dark:hover:text-anime-400 transition-colors text-sm font-medium">
                Home
              </Link>
              <Link to="/products" className="block text-gray-600 dark:text-dark-300 hover:text-anime-600 dark:hover:text-anime-400 transition-colors text-sm font-medium">
                All Products
              </Link>
              <Link to="/category/figures" className="block text-gray-600 dark:text-dark-300 hover:text-anime-600 dark:hover:text-anime-400 transition-colors text-sm font-medium">
                Figures & Collectibles
              </Link>
              <Link to="/category/manga" className="block text-gray-600 dark:text-dark-300 hover:text-anime-600 dark:hover:text-anime-400 transition-colors text-sm font-medium">
                Manga & Light Novels
              </Link>
              <Link to="/category/apparel" className="block text-gray-600 dark:text-dark-300 hover:text-anime-600 dark:hover:text-anime-400 transition-colors text-sm font-medium">
                Apparel & Accessories
              </Link>
              <Link to="/about" className="block text-gray-600 dark:text-dark-300 hover:text-anime-600 dark:hover:text-anime-400 transition-colors text-sm font-medium">
                About Us
              </Link>
              <Link to="/contact" className="block text-gray-600 dark:text-dark-300 hover:text-anime-600 dark:hover:text-anime-400 transition-colors text-sm font-medium">
                Contact
              </Link>
            </nav>
          </div>

          {/* Customer Service */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-gray-900 dark:text-dark-100">Customer Service</h3>
            <nav className="space-y-3">
              <Link to="/shipping" className="block text-gray-600 dark:text-dark-300 hover:text-anime-600 dark:hover:text-anime-400 transition-colors text-sm font-medium">
                Shipping Information
              </Link>
              <Link to="/returns" className="block text-gray-600 dark:text-dark-300 hover:text-anime-600 dark:hover:text-anime-400 transition-colors text-sm font-medium">
                Returns & Exchanges
              </Link>
              <Link to="/cancellation-refund" className="block text-gray-600 dark:text-dark-300 hover:text-anime-600 dark:hover:text-anime-400 transition-colors text-sm font-medium">
                Cancellation & Refund
              </Link>
              <Link to="/size-guide" className="block text-gray-600 dark:text-dark-300 hover:text-anime-600 dark:hover:text-anime-400 transition-colors text-sm font-medium">
                Size Guide
              </Link>
              <Link to="/faq" className="block text-gray-600 dark:text-dark-300 hover:text-anime-600 dark:hover:text-anime-400 transition-colors text-sm font-medium">
                FAQ
              </Link>
              <Link to="/track-order" className="block text-gray-600 dark:text-dark-300 hover:text-anime-600 dark:hover:text-anime-400 transition-colors text-sm font-medium">
                Track Your Order
              </Link>
              <Link to="/privacy" className="block text-gray-600 dark:text-dark-300 hover:text-anime-600 dark:hover:text-anime-400 transition-colors text-sm font-medium">
                Privacy Policy
              </Link>
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-gray-900 dark:text-dark-100">Contact Info</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-anime-100 dark:bg-anime-900/30 rounded-lg flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-anime-600 dark:text-anime-400" />
                </div>
                <div className="text-sm">
                  <p className="font-medium text-gray-900 dark:text-dark-100">123 Anime Street</p>
                  <p className="text-gray-600 dark:text-dark-300">Tokyo District, TD 12345</p>
                  <p className="text-gray-600 dark:text-dark-300">Japan</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-anime-100 dark:bg-anime-900/30 rounded-lg flex items-center justify-center">
                  <Phone className="w-4 h-4 text-anime-600 dark:text-anime-400" />
                </div>
                <div className="text-sm">
                  <p className="font-medium text-gray-900 dark:text-dark-100">7788996633</p>
                  <p className="text-gray-600 dark:text-dark-300">Mon-Fri 9AM-6PM IST</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-anime-100 dark:bg-anime-900/30 rounded-lg flex items-center justify-center">
                  <Mail className="w-4 h-4 text-anime-600 dark:text-anime-400" />
                </div>
                <div className="text-sm">
                  <p className="font-medium text-gray-900 dark:text-dark-100">animestore@gmail.com</p>
                  <p className="text-gray-600 dark:text-dark-300">24/7 Email Support</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-anime-100 dark:bg-anime-900/30 rounded-lg flex items-center justify-center mt-1">
                  <MapPin className="w-4 h-4 text-anime-600 dark:text-anime-400" />
                </div>
                <div className="text-sm">
                  <p className="font-medium text-gray-900 dark:text-dark-100">Address</p>
                  <p className="text-gray-600 dark:text-dark-300">
                    123 Anime Street<br />
                    Tokyo District, TD 12345<br />
                    Japan
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="py-12 border-t border-gray-200 dark:border-dark-700">
          <div className="text-center space-y-6">
            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-dark-100">Stay Updated</h3>
              <p className="text-gray-600 dark:text-dark-300 max-w-md mx-auto">
                Subscribe to our newsletter for the latest anime releases and exclusive offers!
              </p>
            </div>
            
            <form className="max-w-md mx-auto">
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 bg-gray-100 dark:bg-dark-800 border border-gray-200 dark:border-dark-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-anime-500/20 focus:border-anime-500 dark:focus:border-anime-400 text-gray-900 dark:text-dark-100 placeholder-gray-500 dark:placeholder-dark-400 transition-all duration-200"
                />
                <button
                  type="submit"
                  className="px-6 py-3 bg-gradient-to-r from-anime-500 to-accent-500 hover:from-anime-600 hover:to-accent-600 text-white rounded-xl transition-all duration-200 font-semibold flex items-center justify-center space-x-2 shadow-anime hover:shadow-anime-lg transform hover:scale-105"
                >
                  <span>Subscribe</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
            
            <p className="text-xs text-gray-500 dark:text-dark-400">
              No spam, unsubscribe at any time. Your privacy is important to us.
            </p>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="py-8 border-t border-gray-200 dark:border-dark-700">
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
            <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-6">
              <p className="text-gray-600 dark:text-dark-300 text-sm">
                © {currentYear} aapex. All rights reserved.
              </p>
              <div className="flex items-center space-x-1 text-xs text-gray-500 dark:text-dark-400">
                <span>Made with</span>
                <Heart className="w-3 h-3 text-danger-500" />
                <span>for anime fans worldwide</span>
              </div>
            </div>
            
            <div className="flex flex-wrap justify-center lg:justify-end gap-x-6 gap-y-2">
              <Link to="/terms" className="text-gray-500 dark:text-dark-400 hover:text-anime-600 dark:hover:text-anime-400 text-sm transition-colors font-medium">
                Terms of Service
              </Link>
              <Link to="/privacy" className="text-gray-500 dark:text-dark-400 hover:text-anime-600 dark:hover:text-anime-400 text-sm transition-colors font-medium">
                Privacy Policy
              </Link>
              <Link to="/cookies" className="text-gray-500 dark:text-dark-400 hover:text-anime-600 dark:hover:text-anime-400 text-sm transition-colors font-medium">
                Cookie Policy
              </Link>
              <Link to="/accessibility" className="text-gray-500 dark:text-dark-400 hover:text-anime-600 dark:hover:text-anime-400 text-sm transition-colors font-medium">
                Accessibility
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
