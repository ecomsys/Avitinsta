import { useEffect, useState } from "react";
import autoREM from "@/utils/autoRem";
import { BrowserRouter } from "react-router-dom";
import { AppRouter } from "./router";
import { UsePageScrollToTop } from "@/hooks/scroll";

import { UserProvider } from "@/context/user.provider";
import { AuthUIProvider } from "@/context/auth.ui.provider";
import { CartProvider } from "@/context/cart.provider";
import { FavouritesProvider } from "@/context/favourites.provider";

export function AppProviders() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const cleanup = autoREM(1536, 16);

    // триггерим появление после маунта
    queueMicrotask(() => {
      setVisible(true);
    })

    return cleanup;
  }, []);

  return (
    <BrowserRouter basename="/spa/avitinsta">
      <div className={`app ${visible ? "app--visible" : ""}`}>
        <UsePageScrollToTop />
        <UserProvider>
          <AuthUIProvider>
            <CartProvider>
              <FavouritesProvider>
                <AppRouter />
              </FavouritesProvider>
            </CartProvider>
          </AuthUIProvider>
        </UserProvider>
      </div>
    </BrowserRouter>
  );
}
