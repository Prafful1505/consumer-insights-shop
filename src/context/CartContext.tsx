import React, { createContext, useContext, useState } from 'react';
import { CartItem, Report } from '../types';

interface CartContextType {
  items: CartItem[];
  addToCart: (report: Report) => void;
  removeFromCart: (reportId: string) => void;
  updateQuantity: (reportId: string, quantity: number) => void;
  clearCart: () => void;
  total: number;
  itemCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);

  const addToCart = (report: Report) => {
    setItems(prev => {
      const existing = prev.find(item => item.reportId === report.id);
      if (existing) {
        return prev.map(item =>
          item.reportId === report.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { reportId: report.id, report, quantity: 1 }];
    });
  };

  const removeFromCart = (reportId: string) => {
    setItems(prev => prev.filter(item => item.reportId !== reportId));
  };

  const updateQuantity = (reportId: string, quantity: number) => {
    if (quantity === 0) {
      removeFromCart(reportId);
      return;
    }
    setItems(prev =>
      prev.map(item =>
        item.reportId === reportId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const total = items.reduce((sum, item) => sum + (item.report.price * item.quantity), 0);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider value={{
      items,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      total,
      itemCount
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};