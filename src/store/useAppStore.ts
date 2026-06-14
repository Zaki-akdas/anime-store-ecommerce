import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem, WishlistItem, User, Product, ProductVariant } from '../types';
import { UserSessionService } from '../services/cookies';
import { googleSheetsService } from '../services/googleSheets';

interface AppState {
  // User state
  user: User | null;
  isAuthenticated: boolean;
  
  // UI state
  darkMode: boolean;
  sidebarOpen: boolean;
  cartOpen: boolean;
  searchQuery: string;
  
  // Cart state
  cart: CartItem[];
  cartTotal: number;
  cartItemCount: number;
  
  // Wishlist state
  wishlist: WishlistItem[];
  
  // Actions
  setUser: (user: User | null) => void;
  updateUser: (userData: Partial<User>) => void;
  logout: () => void;
  toggleDarkMode: () => void;
  setDarkMode: (darkMode: boolean) => void;
  toggleSidebar: () => void;
  toggleCart: () => void;
  setSearchQuery: (query: string) => void;
  
  // Cart actions
  // Enhanced cart: support explicit quantity and optional variant (e.g., size)
  addToCart: (product: Product, quantity?: number, selectedVariant?: ProductVariant) => void;
  removeFromCart: (productId: string) => void;
  updateCartItemQuantity: (productId: string, quantity: number) => void;
  // Variant-safe operations by cart line id
  removeCartItem: (cartItemId: string) => void;
  updateCartItemQuantityById: (cartItemId: string, quantity: number) => void;
  clearCart: () => void;
  
  // Wishlist actions
  addToWishlist: (product: Product) => void;
  removeFromWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
}

const calculateCartTotal = (cart: CartItem[]): number => {
  return cart.reduce((total, item) => total + (item.product.price * item.quantity), 0);
};

const calculateCartItemCount = (cart: CartItem[]): number => {
  return cart.reduce((count, item) => count + item.quantity, 0);
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Initial state
      user: null,
      isAuthenticated: false,
      darkMode: true, // Default to dark mode as requested
      sidebarOpen: false,
      cartOpen: false,
      searchQuery: '',
      cart: [],
      cartTotal: 0,
      cartItemCount: 0,
      wishlist: [],
      
      // User actions
      setUser: (user) => {
        set({ user, isAuthenticated: !!user });
        
        // Save to cookies and Google Sheets if user exists
        if (user) {
          UserSessionService.saveUserSession(user, true);
          // Avoid noisy errors if Google Sheets isn't configured
          if (typeof (googleSheetsService as any).isConfigured === 'function' && (googleSheetsService as any).isConfigured()) {
            googleSheetsService.saveUser({
              ...user,
              loginMethod: user.loginMethod || 'email',
              lastLogin: new Date().toISOString()
            });
          }
        }
      },
      
      updateUser: (userData) => {
        const state = get();
        if (state.user) {
          const updatedUser = { ...state.user, ...userData };
          set({ user: updatedUser });
          
          // Update cookies and Google Sheets
          UserSessionService.updateUserSession(userData);
          if (typeof (googleSheetsService as any).isConfigured === 'function' && (googleSheetsService as any).isConfigured()) {
            googleSheetsService.saveUser({
              ...updatedUser,
              loginMethod: updatedUser.loginMethod || 'email',
              lastLogin: new Date().toISOString()
            });
          }
        }
      },
      
      logout: () => {
        set({ user: null, isAuthenticated: false });
        UserSessionService.clearUserSession();
      },
      
      // UI actions
      toggleDarkMode: () => {
        const { darkMode } = get();
        const newDarkMode = !darkMode;
        set({ darkMode: newDarkMode });
        
        // Update document class
        if (newDarkMode) {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
      },
      
      setDarkMode: (darkMode) => {
        set({ darkMode });
        
        // Update document class
        if (darkMode) {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
      },
      
      toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
      toggleCart: () => set((state) => ({ cartOpen: !state.cartOpen })),
      setSearchQuery: (searchQuery) => set({ searchQuery }),
      
      // Cart actions
      addToCart: (product, quantity = 1, selectedVariant) => {
        const { cart } = get();
        // Consider variant (e.g., size/color) when merging cart lines
        const variantKey = selectedVariant?.id || '';
        const existingItem = cart.find(
          (item) => item.product.id === product.id && (item.selectedVariant?.id || '') === variantKey
        );

        let newCart: CartItem[];
        const maxQty = Math.max(0, product.stock ?? Infinity);
        const addQty = Math.max(1, quantity);

        if (existingItem) {
          newCart = cart.map((item) => {
            if (item.product.id === product.id && (item.selectedVariant?.id || '') === variantKey) {
              const nextQty = Math.min(maxQty, item.quantity + addQty);
              return { ...item, quantity: nextQty };
            }
            return item;
          });
        } else {
          const newItem: CartItem = {
            id: `${product.id}${variantKey ? `-${variantKey}` : ''}-${Date.now()}`,
            product,
            quantity: Math.min(maxQty, addQty),
            selectedVariant,
          };
          newCart = [...cart, newItem];
        }

        set({
          cart: newCart,
          cartTotal: calculateCartTotal(newCart),
          cartItemCount: calculateCartItemCount(newCart),
        });
      },
      
      removeFromCart: (productId) => {
        const { cart } = get();
        const newCart = cart.filter(item => item.product.id !== productId);
        
        set({
          cart: newCart,
          cartTotal: calculateCartTotal(newCart),
          cartItemCount: calculateCartItemCount(newCart)
        });
      },

      // Remove a specific cart line by its unique id (supports variants of same product)
      removeCartItem: (cartItemId) => {
        const { cart } = get();
        const newCart = cart.filter((item) => item.id !== cartItemId);
        set({
          cart: newCart,
          cartTotal: calculateCartTotal(newCart),
          cartItemCount: calculateCartItemCount(newCart),
        });
      },
      
      updateCartItemQuantity: (productId, quantity) => {
        const { cart } = get();
        
        if (quantity <= 0) {
          get().removeFromCart(productId);
          return;
        }
        
        const newCart = cart.map(item => {
          if (item.product.id === productId) {
            const maxQty = Math.max(0, item.product.stock ?? Infinity);
            const nextQty = Math.min(maxQty, quantity);
            return { ...item, quantity: nextQty };
          }
          return item;
        });
        
        set({
          cart: newCart,
          cartTotal: calculateCartTotal(newCart),
          cartItemCount: calculateCartItemCount(newCart)
        });
      },

      // Variant-safe quantity updates by cart line id
      updateCartItemQuantityById: (cartItemId, quantity) => {
        const { cart } = get();
        if (quantity <= 0) {
          get().removeCartItem(cartItemId);
          return;
        }
        const newCart = cart.map((item) => {
          if (item.id === cartItemId) {
            const maxQty = Math.max(0, item.product.stock ?? Infinity);
            const nextQty = Math.min(maxQty, quantity);
            return { ...item, quantity: nextQty };
          }
          return item;
        });
        set({
          cart: newCart,
          cartTotal: calculateCartTotal(newCart),
          cartItemCount: calculateCartItemCount(newCart),
        });
      },
      
      clearCart: () => set({ cart: [], cartTotal: 0, cartItemCount: 0 }),
      
      // Wishlist actions
      addToWishlist: (product) => {
        const { wishlist } = get();
        const exists = wishlist.find(item => item.product.id === product.id);
        
        if (!exists) {
          const newWishlistItem: WishlistItem = {
            id: `wishlist-${product.id}-${Date.now()}`,
            product,
            dateAdded: new Date().toISOString()
          };
          
          set({ wishlist: [...wishlist, newWishlistItem] });
        }
      },
      
      removeFromWishlist: (productId) => {
        const { wishlist } = get();
        const newWishlist = wishlist.filter(item => item.product.id !== productId);
        set({ wishlist: newWishlist });
      },
      
      isInWishlist: (productId) => {
        const { wishlist } = get();
        return wishlist.some(item => item.product.id === productId);
      }
    }),
    {
      name: 'anime-store',
      partialize: (state) => ({
        darkMode: state.darkMode,
        cart: state.cart,
        wishlist: state.wishlist,
        user: state.user,
        isAuthenticated: state.isAuthenticated
      }),
      onRehydrateStorage: () => (state) => {
        if (state) {
          // Apply dark mode on rehydration
          if (state.darkMode) {
            document.documentElement.classList.add('dark');
          } else {
            document.documentElement.classList.remove('dark');
          }
          
          // Recalculate cart totals
          state.cartTotal = calculateCartTotal(state.cart);
          state.cartItemCount = calculateCartItemCount(state.cart);
        }
      }
    }
  )
);
