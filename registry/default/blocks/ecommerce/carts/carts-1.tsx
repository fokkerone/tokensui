'use client';

import { useState } from 'react';
import { CartItem } from './cart-001/components/cart-item';
import { OrderSummary } from './cart-001/components/order-summary';

interface CartItemData {
  id: string;
  name: string;
  image: string;
  variant: string;
  sku: string;
  price: number;
  quantity: number;
  inStock: boolean;
}

const initialCartItems: CartItemData[] = [
  {
    id: '1',
    name: 'Minimalist Beige Sneakers',
    image:
      'https://assets.adidas.com/images/h_2000,f_auto,q_auto,fl_lossy,c_fill,g_auto/5e494fe67f4a4307928e9e9cb5a5c5d9_9366/Aspyre_Schuh_Weiss_JI2124_01_00_standard.jpg',
    variant: 'Size: EU 36',
    sku: '000001',
    price: 120.0,
    quantity: 1,
    inStock: true,
  },
  {
    id: '2',
    name: 'Embroidered Blue Top',
    image:
      'https://assets.adidas.com/images/h_2000,f_auto,q_auto,fl_lossy,c_fill,g_auto/5e494fe67f4a4307928e9e9cb5a5c5d9_9366/Aspyre_Schuh_Weiss_JI2124_01_00_standard.jpg',
    variant: 'Size: S',
    sku: '000002',
    price: 140.0,
    quantity: 1,
    inStock: true,
  },
  {
    id: '3',
    name: 'Classic Fedora Hat',
    image:
      'https://assets.adidas.com/images/h_2000,f_auto,q_auto,fl_lossy,c_fill,g_auto/5e494fe67f4a4307928e9e9cb5a5c5d9_9366/Aspyre_Schuh_Weiss_JI2124_01_00_standard.jpg',
    variant: 'Color: Beige',
    sku: '000003',
    price: 84.0,
    quantity: 1,
    inStock: true,
  },
];

const ShoppingCart = () => {
  const [cartItems, setCartItems] = useState<CartItemData[]>(initialCartItems);

  const handleQuantityChange = (id: string, newQuantity: number) => {
    setCartItems((items) => items.map((item) => (item.id === id ? { ...item, quantity: newQuantity } : item)));
  };

  const handleRemove = (id: string) => {
    setCartItems((items) => items.filter((item) => item.id !== id));
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const shipping = 9.99;

  return (
    <div className="min-h-screen bg-background py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-8">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.length === 0 ? (
              <div className="bg-card rounded-lg shadow-card p-8 text-center">
                <p className="text-muted-foreground">Your cart is empty</p>
              </div>
            ) : (
              cartItems.map((item) => (
                <CartItem key={item.id} {...item} onQuantityChange={handleQuantityChange} onRemove={handleRemove} />
              ))
            )}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <OrderSummary itemCount={itemCount} subtotal={subtotal} shipping={shipping} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShoppingCart;
