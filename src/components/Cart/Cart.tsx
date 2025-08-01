import React from 'react';
import { ArrowLeft, Trash2, Plus, Minus } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';

interface CartProps {
  onBack: () => void;
  onCheckout: () => void;
  onNavigate: (page: string) => void;
}

const Cart: React.FC<CartProps> = ({ onBack, onCheckout, onNavigate }) => {
  const { items, removeFromCart, updateQuantity, total } = useCart();
  const { user } = useAuth();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price / 100);
  };

  if (items.length === 0) {
    return (
      <div className="py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Your cart is empty</h2>
          <p className="text-gray-600 mb-8">Discover our premium analytics reports and add them to your cart.</p>
          <button
            onClick={() => onNavigate('reports')}
            className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Browse Reports
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center">
            <button
              onClick={onBack}
              className="flex items-center text-blue-600 hover:text-blue-800 mr-4 transition-colors"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Continue Shopping
            </button>
            <h1 className="text-3xl font-bold text-gray-900">Shopping Cart</h1>
          </div>
          <div className="text-right">
            <div className="text-sm text-gray-500">
              {items.reduce((sum, item) => sum + item.quantity, 0)} items
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
              {items.map((item) => (
                <div key={item.reportId} className="p-6 border-b border-gray-100 last:border-b-0">
                  <div className="flex items-start space-x-4">
                    <img
                      src={item.report.thumbnail}
                      alt={item.report.title}
                      className="w-20 h-20 object-cover rounded-lg flex-shrink-0"
                    />
                    
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">
                        {item.report.title}
                      </h3>
                      <p className="text-sm text-gray-600 mb-2">{item.report.category}</p>
                      <p className="text-sm text-gray-500 line-clamp-2">
                        {item.report.description}
                      </p>
                    </div>

                    <div className="flex flex-col items-end space-y-2">
                      <div className="text-lg font-semibold text-gray-900">
                        {formatPrice(item.report.price)}
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => updateQuantity(item.reportId, item.quantity - 1)}
                          className="p-1 rounded-full hover:bg-gray-100 transition-colors"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="text-center w-8">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.reportId, item.quantity + 1)}
                          className="p-1 rounded-full hover:bg-gray-100 transition-colors"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.reportId)}
                        className="text-red-600 hover:text-red-800 transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white border border-gray-200 rounded-lg p-6 sticky top-24">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h3>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-medium">{formatPrice(total)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Processing Fee</span>
                  <span className="font-medium">Free</span>
                </div>
                <div className="border-t border-gray-100 pt-3">
                  <div className="flex justify-between">
                    <span className="text-lg font-semibold">Total</span>
                    <span className="text-lg font-semibold">{formatPrice(total)}</span>
                  </div>
                </div>
              </div>

              {user ? (
                <button
                  onClick={onCheckout}
                  className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                >
                  Proceed to Checkout
                </button>
              ) : (
                <div className="space-y-3">
                  <button
                    onClick={() => onNavigate('auth')}
                    className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                  >
                    Sign in to Checkout
                  </button>
                  <p className="text-sm text-gray-500 text-center">
                    You need to be signed in to complete your purchase
                  </p>
                </div>
              )}

              <div className="mt-4 text-xs text-gray-500 text-center">
                <p>Secure checkout • 30-day money-back guarantee</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;