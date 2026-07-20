import { useEffect, useMemo, useState } from 'react';
import CartDrawer from './components/CartDrawer';
import Landing from './components/Landing';
import OwnerPortal from './components/OwnerPortal';
import Storefront from './components/Storefront';
import type { CartLine, Product } from './types';

const CART_KEY = 'kda_cart_v1';

function getRoute() {
  const hash = window.location.hash;
  if (hash.startsWith('#/boutique')) return 'boutique';
  if (hash.startsWith('#/proprietaire')) return 'proprietaire';
  return 'accueil';
}

function getCart(): CartLine[] {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY) || '[]') as CartLine[];
  } catch {
    return [];
  }
}

export default function App() {
  const [route, setRoute] = useState(getRoute);
  const [cart, setCart] = useState<CartLine[]>(getCart);
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(getRoute());
      setCartOpen(false);
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);

  const cartCount = useMemo(() => cart.reduce((sum, line) => sum + line.quantity, 0), [cart]);

  const addToCart = (product: Product) => {
    setCart((current) => {
      const existing = current.find((line) => line.product.id === product.id);
      return existing
        ? current.map((line) => line.product.id === product.id ? { ...line, quantity: line.quantity + 1 } : line)
        : [...current, { product, quantity: 1 }];
    });
    setCartOpen(true);
  };

  const updateQuantity = (productId: string, quantity: number) => {
    setCart((current) => quantity <= 0
      ? current.filter((line) => line.product.id !== productId)
      : current.map((line) => line.product.id === productId ? { ...line, quantity: Math.min(quantity, 9) } : line));
  };

  if (route === 'proprietaire') return <OwnerPortal />;

  return <>
    {route === 'boutique'
      ? <Storefront cartCount={cartCount} onCart={() => setCartOpen(true)} onAdd={addToCart} />
      : <Landing cartCount={cartCount} onCart={() => setCartOpen(true)} onQuickAdd={addToCart} />}
    <CartDrawer open={cartOpen} lines={cart} onClose={() => setCartOpen(false)} onQuantity={updateQuantity} onClear={() => setCart([])} />
  </>;
}

