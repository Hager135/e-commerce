"use client"
import React, { createContext, useContext, useState, useEffect } from 'react';
import { getLoggedUserCart } from '@/app/AddButton.tsx/cart.actions';
import { getLoggedUserWishlist } from '@/app/wishlist/wishlist.actions';

interface AppContextType {
    cartCount: number;
    wishlistCount: number;
    refreshCart: () => Promise<void>;
    refreshWishlist: () => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
    const [cartCount, setCartCount] = useState(0);
    const [wishlistCount, setWishlistCount] = useState(0);

    const refreshCart = async () => {
        try {
            const res = await getLoggedUserCart();
            if (res.status === "success") setCartCount(res.numOfCartItems || 0);
        } catch (error) { console.error(error); }
    };

    const refreshWishlist = async () => {
        try {
            const res = await getLoggedUserWishlist();
            if (res.status === "success") setWishlistCount(res.count || 0);
        } catch (error) { console.error(error); }
    };

    useEffect(() => {
        refreshCart();
        refreshWishlist();
    }, []);

    return (
        <AppContext.Provider value={{ cartCount, wishlistCount, refreshCart, refreshWishlist }}>
            {children}
        </AppContext.Provider>
    );
}

export const useApp = () => {
    const context = useContext(AppContext);
    if (!context) throw new Error("useApp must be used within AppProvider");
    return context;
};