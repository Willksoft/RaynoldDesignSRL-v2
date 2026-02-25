import React, { createContext, useContext, useState, ReactNode } from 'react';
import { ProductItem } from '../types';

interface ShopContextType {
  cart: ProductItem[];
  favorites: string[]; // IDs of favorite products
  isCartOpen: boolean;
  addToCart: (product: ProductItem) => void;
  removeFromCart: (productId: string) => void;
  toggleFavorite: (productId: string) => void;
  toggleCart: () => void;
  clearCart: () => void;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export const ShopProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<ProductItem[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (product: ProductItem) => {
    // Avoid duplicates for this simple implementation, or allow quantity logic
    if (!cart.find(item => item.id === product.id)) {
      setCart([...cart, product]);
    }
    setIsCartOpen(true);
  };

  const removeFromCart = (productId: string) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  const toggleFavorite = (productId: string) => {
    if (favorites.includes(productId)) {
      setFavorites(favorites.filter(id => id !== productId));
    } else {
      setFavorites([...favorites, productId]);
    }
  };

  const toggleCart = () => setIsCartOpen(!isCartOpen);
  
  const clearCart = () => setCart([]);

  return (
    <ShopContext.Provider value={{ 
      cart, 
      favorites, 
      isCartOpen, 
      addToCart, 
      removeFromCart, 
      toggleFavorite, 
      toggleCart,
      clearCart 
    }}>
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};