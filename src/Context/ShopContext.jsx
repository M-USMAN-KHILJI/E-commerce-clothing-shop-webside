import React, { createContext, useState, useEffect } from 'react';

export const ShopContext = createContext();

export const ShopProvider = ({ children }) => {
    // Initialize state from localStorage if available, otherwise empty arrays
    const [cartItems, setCartItems] = useState(() => {
        const localData = localStorage.getItem('cartItems');
        return localData ? JSON.parse(localData) : [];
    });

    const [favourites, setFavourites] = useState(() => {
        const localData = localStorage.getItem('favourites');
        return localData ? JSON.parse(localData) : [];
    });

    // Save to localStorage whenever state changes
    useEffect(() => {
        localStorage.setItem('cartItems', JSON.stringify(cartItems));
    }, [cartItems]);

    useEffect(() => {
        localStorage.setItem('favourites', JSON.stringify(favourites));
    }, [favourites]);

    // Cart Functions
    const addToCart = (product, quantity = 1) => {
        setCartItems((prevItems) => {
            const existingItem = prevItems.find(item => item.id === product.id);
            if (existingItem) {
                return prevItems.map(item =>
                    item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
                );
            }
            return [...prevItems, { ...product, quantity: quantity }];
        });
    };

    const removeFromCart = (productId) => {
        setCartItems((prevItems) => prevItems.filter(item => item.id !== productId));
    };

    const updateCartQuantity = (productId, newQuantity) => {
        if (newQuantity < 1) return; // Prevent less than 1 quantity
        setCartItems((prevItems) =>
            prevItems.map(item =>
                item.id === productId ? { ...item, quantity: newQuantity } : item
            )
        );
    };

    const clearCart = () => {
        setCartItems([]);
    };

    const getCartTotal = () => {
        return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
    };

    const getCartCount = () => {
        return cartItems.reduce((count, item) => count + item.quantity, 0);
    };

    const isInCart = (productId) => {
        return cartItems.some(item => item.id === productId);
    };

    // Favourites Functions
    const toggleFavourite = (product) => {
        setFavourites((prevFavs) => {
            const isFav = prevFavs.some(item => item.id === product.id);
            if (isFav) {
                return prevFavs.filter(item => item.id !== product.id); // Remove if already fav
            } else {
                return [...prevFavs, product]; // Add if not fav
            }
        });
    };

    const isFavourite = (productId) => {
        return favourites.some(item => item.id === productId);
    };

    return (
        <ShopContext.Provider value={{
            cartItems,
            addToCart,
            removeFromCart,
            updateCartQuantity,
            clearCart,
            getCartTotal,
            getCartCount,
            isInCart,
            favourites,
            toggleFavourite,
            isFavourite
        }}>
            {children}
        </ShopContext.Provider>
    );
};
