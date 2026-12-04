'use client';

import Image from 'next/image';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import {
  createContext,
  useContext,
  useCallback,
  useEffect,
  useState,
  type ReactNode,
} from 'react';

export type CartProduct = {
  id: string;
  name: string;
  image: string;
  price: number;
};

type CartLine = CartProduct & { quantity: number };

type CartContextValue = {
  items: CartLine[];
  itemCount: number;
  subtotal: number;
  isOpen: boolean;
  addItem: (product: CartProduct) => void;
  changeQuantity: (id: string, amount: number) => void;
  openCart: () => void;
  closeCart: () => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const currency = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
});

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartLine[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const itemCount = items.reduce((total, item) => total + item.quantity, 0);
  const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0);
  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  function addItem(product: CartProduct) {
    setItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.id === product.id);

      if (existingItem) {
        return currentItems.map((item) => (
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        ));
      }

      return [...currentItems, { ...product, quantity: 1 }];
    });
    setIsOpen(true);
  }

  function changeQuantity(id: string, amount: number) {
    setItems((currentItems) => currentItems
      .map((item) => item.id === id ? { ...item, quantity: item.quantity + amount } : item)
      .filter((item) => item.quantity > 0));
  }

  const value: CartContextValue = {
    items,
    itemCount,
    subtotal,
    isOpen,
    addItem,
    changeQuantity,
    openCart,
    closeCart,
    clearCart: () => setItems([]),
  };

  return (
    <CartContext.Provider value={value}>
      {children}
      <CartDrawer />
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error('useCart deve ser usado dentro de CartProvider.');
  }

  return context;
}

export function CartButton() {
  const { itemCount, isOpen, openCart } = useCart();

  return (
    <button
      className="cart-trigger"
      type="button"
      aria-label={`Abrir carrinho, ${itemCount} ${itemCount === 1 ? 'item' : 'itens'}`}
      aria-controls="cart-drawer"
      aria-expanded={isOpen}
      onClick={openCart}
    >
      <ShoppingBag size={18} aria-hidden="true" />
      <span>Carrinho</span>
      <span className="cart-count" aria-hidden="true">{itemCount}</span>
    </button>
  );
}

function CartDrawer() {
  const { items, subtotal, isOpen, changeQuantity, closeCart, clearCart } = useCart();

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousFocus = document.activeElement as HTMLElement | null;
    const closeButton = document.getElementById('cart-close');
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButton?.focus();

    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        closeCart();
      }
    }

    document.addEventListener('keydown', handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleEscape);
      previousFocus?.focus();
    };
  }, [isOpen, closeCart]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="cart-overlay"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          closeCart();
        }
      }}
    >
      <aside
        className="cart-drawer"
        id="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
      >
        <div className="cart-header">
          <div>
            <div className="eyebrow">Seu pedido</div>
            <h2 id="cart-title">Carrinho</h2>
          </div>
          <button className="cart-icon-button" id="cart-close" type="button" aria-label="Fechar carrinho" onClick={closeCart}>
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="cart-empty">
            <ShoppingBag size={34} aria-hidden="true" />
            <h3>Seu carrinho está vazio</h3>
            <p>Escolha algo gostoso para acompanhar sua pausa.</p>
            <button className="btn" type="button" onClick={closeCart}>Ver o cardápio</button>
          </div>
        ) : (
          <>
            <ul className="cart-items">
              {items.map((item) => (
                <li className="cart-line" key={item.id}>
                  <Image src={item.image} alt="" width={76} height={76} />
                  <div className="cart-line-info">
                    <h3>{item.name}</h3>
                    <span>{currency.format(item.price)}</span>
                    <div className="quantity-control" aria-label={`Quantidade de ${item.name}`}>
                      <button
                        className="cart-icon-button"
                        type="button"
                        aria-label={`Remover uma unidade de ${item.name}`}
                        onClick={() => changeQuantity(item.id, -1)}
                      >
                        <Minus size={14} aria-hidden="true" />
                      </button>
                      <span aria-live="polite">{item.quantity}</span>
                      <button
                        className="cart-icon-button"
                        type="button"
                        aria-label={`Adicionar uma unidade de ${item.name}`}
                        onClick={() => changeQuantity(item.id, 1)}
                      >
                        <Plus size={14} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                  <strong className="cart-line-total">{currency.format(item.price * item.quantity)}</strong>
                </li>
              ))}
            </ul>
            <div className="cart-summary">
              <div className="cart-subtotal">
                <span>Subtotal</span>
                <strong>{currency.format(subtotal)}</strong>
              </div>
              <p>Valores ilustrativos de um projeto conceitual.</p>
              <button className="cart-clear" type="button" onClick={clearCart}>
                <Trash2 size={15} aria-hidden="true" />
                Limpar carrinho
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}