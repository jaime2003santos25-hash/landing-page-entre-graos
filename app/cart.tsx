'use client';

import Image from 'next/image';
import { Check, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import {
  createContext,
  useContext,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import type { CartItem, ItemCustomization, MenuItem } from './menu-types';

type PickupOrder = {
  name: string;
  items: CartItem[];
  subtotal: number;
};

type CartContextValue = {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  isOpen: boolean;
  addItem: (product: MenuItem, customization?: ItemCustomization) => void;
  changeQuantity: (id: string, amount: number) => void;
  removeItem: (id: string) => void;
  openCart: () => void;
  closeCart: () => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const CART_STORAGE_KEY = 'entre-graos-cart';
const currency = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
});

function isCartItem(value: unknown): value is CartItem {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const item = value as Record<string, unknown>;
  return typeof item.lineId === 'string'
    && typeof item.id === 'string'
    && typeof item.name === 'string'
    && typeof item.image === 'string'
    && typeof item.price === 'number'
    && Number.isFinite(item.price)
    && item.price >= 0
    && Number.isInteger(item.quantity)
    && typeof item.quantity === 'number'
    && item.quantity > 0
    && (item.option === undefined || typeof item.option === 'string')
    && (item.note === undefined || typeof item.note === 'string');
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [cartLoaded, setCartLoaded] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const itemCount = items.reduce((total, item) => total + item.quantity, 0);
  const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0);
  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    try {
      const storedItems = localStorage.getItem(CART_STORAGE_KEY);
      const parsedItems: unknown = storedItems ? JSON.parse(storedItems) : [];
      setItems(Array.isArray(parsedItems) ? parsedItems.filter(isCartItem) : []);
    } catch {
      setItems([]);
    } finally {
      setCartLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (!cartLoaded) {
      return;
    }

    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Storage can be unavailable in private browsing contexts.
    }
  }, [cartLoaded, items]);

  useEffect(() => () => {
    if (toastTimer.current) {
      clearTimeout(toastTimer.current);
    }
  }, []);

  function dismissToast() {
    if (toastTimer.current) {
      clearTimeout(toastTimer.current);
      toastTimer.current = null;
    }
    setToastMessage(null);
  }

  function addItem(product: MenuItem, customization: ItemCustomization = {}) {
    const option = customization.option?.trim() || undefined;
    const note = customization.note?.trim() || undefined;
    const newLineId = crypto.randomUUID();

    setItems((currentItems) => {
      const existingItem = currentItems.find((item) => (
        item.id === product.id && item.option === option && item.note === note
      ));

      if (existingItem) {
        return currentItems.map((item) => (
          item.lineId === existingItem.lineId ? { ...item, quantity: item.quantity + 1 } : item
        ));
      }

      return [...currentItems, {
        lineId: newLineId,
        id: product.id,
        name: product.name,
        image: product.image,
        price: product.price,
        quantity: 1,
        ...(option ? { option } : {}),
        ...(note ? { note } : {}),
      }];
    });

    setToastMessage(`${product.name} adicionado ao carrinho.`);
    if (toastTimer.current) {
      clearTimeout(toastTimer.current);
    }
    toastTimer.current = setTimeout(() => setToastMessage(null), 4200);
  }

  function changeQuantity(lineId: string, amount: number) {
    setItems((currentItems) => currentItems
      .map((item) => item.lineId === lineId ? { ...item, quantity: item.quantity + amount } : item)
      .filter((item) => item.quantity > 0));
  }

  function removeItem(lineId: string) {
    setItems((currentItems) => currentItems.filter((item) => item.lineId !== lineId));
  }

  const value: CartContextValue = {
    items,
    itemCount,
    subtotal,
    isOpen,
    addItem,
    changeQuantity,
    removeItem,
    openCart,
    closeCart,
    clearCart: () => setItems([]),
  };

  return (
    <CartContext.Provider value={value}>
      {children}
      <CartDrawer />
      <CartToast
        message={toastMessage}
        onDismiss={dismissToast}
        onOpenCart={() => {
          dismissToast();
          openCart();
        }}
      />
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
  const { items, subtotal, isOpen, changeQuantity, removeItem, closeCart, clearCart } = useCart();
  const [pickupName, setPickupName] = useState('');
  const [completedOrder, setCompletedOrder] = useState<PickupOrder | null>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousFocus = document.activeElement as HTMLElement | null;
    const closeButton = document.getElementById('cart-close');
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButton?.focus();

    function handleDialogKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        closeCart();
        return;
      }

      if (event.key !== 'Tab') {
        return;
      }

      const drawer = document.getElementById('cart-drawer');
      const focusable = drawer?.querySelectorAll<HTMLElement>(
        'button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), a[href]',
      );
      const first = focusable?.[0];
      const last = focusable?.[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    }

    document.addEventListener('keydown', handleDialogKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleDialogKeyDown);
      previousFocus?.focus();
    };
  }, [isOpen, closeCart]);

  if (!isOpen) {
    return null;
  }

  function finalizeOrder() {
    if (items.length === 0) {
      return;
    }

    setCompletedOrder({
      name: pickupName.trim(),
      items: items.map((item) => ({ ...item })),
      subtotal,
    });
    clearCart();
  }

  function startNewOrder() {
    setCompletedOrder(null);
    setPickupName('');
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

        {completedOrder ? (
          <section className="pickup-confirmation" aria-live="polite">
            <div className="eyebrow">Retirada no balcão</div>
            <h3>Seu resumo está pronto.</h3>
            <p>
              {completedOrder.name ? `${completedOrder.name}, ` : ''}
              apresente este resumo no balcão para concluir seu pedido.
            </p>
            <ul className="pickup-receipt">
              {completedOrder.items.map((item) => (
                <li key={item.lineId}>
                  <span className="pickup-receipt-item">
                    {item.quantity} × {item.name}
                    {(item.option || item.note) && (
                      <small>{[item.option, item.note].filter(Boolean).join(' · ')}</small>
                    )}
                  </span>
                  <strong>{currency.format(item.price * item.quantity)}</strong>
                </li>
              ))}
            </ul>
            <div className="pickup-receipt-total">
              <span>Subtotal</span>
              <strong>{currency.format(completedOrder.subtotal)}</strong>
            </div>
            <button className="btn" type="button" onClick={startNewOrder}>Iniciar novo pedido</button>
          </section>
        ) : items.length === 0 ? (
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
                <li className="cart-line" key={item.lineId}>
                  <Image src={item.image} alt="" width={76} height={76} />
                  <div className="cart-line-info">
                    <h3>{item.name}</h3>
                    <span>{currency.format(item.price)}</span>
                    {item.option && <span className="cart-customization">Leite {item.option.toLowerCase()}</span>}
                    {item.note && <p className="cart-item-note">{item.note}</p>}
                    <div className="quantity-control" role="group" aria-label={`Quantidade de ${item.name}`}>
                      <button
                        className="cart-icon-button"
                        type="button"
                        aria-label={`Remover uma unidade de ${item.name}`}
                        onClick={() => changeQuantity(item.lineId, -1)}
                      >
                        <Minus size={14} aria-hidden="true" />
                      </button>
                      <span aria-live="polite">{item.quantity}</span>
                      <button
                        className="cart-icon-button"
                        type="button"
                        aria-label={`Adicionar uma unidade de ${item.name}`}
                        onClick={() => changeQuantity(item.lineId, 1)}
                      >
                        <Plus size={14} aria-hidden="true" />
                      </button>
                    </div>
                    <button className="cart-line-remove" type="button" onClick={() => removeItem(item.lineId)}>
                      <Trash2 size={14} aria-hidden="true" />
                      <span>Remover item</span>
                    </button>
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
              <p className="cart-pickup-note">Retirada no balcão. Informe seu nome para identificar o pedido.</p>
              <form
                className="pickup-form"
                onSubmit={(event) => {
                  event.preventDefault();
                  finalizeOrder();
                }}
              >
                <label htmlFor="pickup-name">Nome para retirada ou mesa (opcional)</label>
                <input
                  id="pickup-name"
                  autoComplete="name"
                  maxLength={60}
                  value={pickupName}
                  onChange={(event) => setPickupName(event.target.value)}
                  placeholder="Como podemos chamar você?"
                />
                <button className="btn pickup-checkout" type="submit">Finalizar pedido</button>
              </form>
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

function CartToast({
  message,
  onDismiss,
  onOpenCart,
}: {
  message: string | null;
  onDismiss: () => void;
  onOpenCart: () => void;
}) {
  if (!message) {
    return null;
  }

  return (
    <div className="cart-toast" role="status" aria-live="polite">
      <span className="cart-toast-icon" aria-hidden="true"><Check size={16} /></span>
      <span className="cart-toast-message">{message}</span>
      <button className="cart-toast-open" type="button" onClick={onOpenCart}>Abrir carrinho</button>
      <button className="cart-toast-dismiss" type="button" aria-label="Dispensar aviso" onClick={onDismiss}>
        <X size={16} aria-hidden="true" />
      </button>
    </div>
  );
}