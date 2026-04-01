import { useState, useEffect, type ReactNode } from "react";
import { CartContext, type CartItem } from "./cart.context";
import { useUser } from "@/context/use.all";

type CartProviderProps = {
  children: ReactNode;
};

export function CartProvider({ children }: CartProviderProps) {
  const { user } = useUser();

  const [items, setItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem("cartItems");
    return saved ? JSON.parse(saved) : [];
  });

  /* ===============================
     LOCAL STORAGE
  =============================== */
  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(items));
  }, [items]);

  /* ===============================
     SERVER SYNC (FAKE)
  =============================== */
  useEffect(() => {
    if (!user) return; // только для авторизованных

    async function syncWithServer() {
      console.log(" Sync cart with server...");

      // имитация delay
      await new Promise((res) => setTimeout(res, 800));

      console.log(" Cart synced");
    }

    syncWithServer();
  }, [items, user]);

  /* ===============================
     ACTIONS
  =============================== */
  const addItem = (item: CartItem) => {
    setItems((prev) => {
      const exists = prev.some((i) => i.productId === item.productId);
      if (exists) return prev;
      return [...prev, item];
    });
  };

  const removeItem = (productId: string) => {
    setItems((prev) => prev.filter((i) => i.productId !== productId));
  };

  const clearCart = () => {
    setItems([]);
  };

  const isInCart = (productId: string) => {
    return items.some((i) => i.productId === productId);
  };

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        clearCart,
        isInCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
