import type { Product, CartItem } from "../types/product";

const CART_STORAGE_KEY = 'food_store_cart';

// Función auxiliar privada para no repetir código 
const getCart = (): CartItem[] => {
    return JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || '[]');
};

// 1. Agregar al carrito [HU-P1-03]
export const addToCart = (product: Product): void => {
    const cart = getCart();
    const existingItem = cart.find((item: CartItem) => item.product.id === product.id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ product, quantity: 1 });
    }

    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    alert(`${product.nombre} se agregó al carrito!`);
};

// 2. Sumar/Restar cantidad desde el carrito
export const updateQuantity = (productId: number, action: 'add' | 'remove'): void => {
    const cart = getCart();
    const item = cart.find((i: CartItem) => i.product.id === productId);
    
    if (item) {
        if (action === 'add') {
            item.quantity++;
        } else if (action === 'remove' && item.quantity > 1) {
            item.quantity--;
        }
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    }
};

// 3. Eliminar producto por completo 
export const removeFromCart = (productId: number): void => {
    const cart = getCart().filter((item: CartItem) => item.product.id !== productId);
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
};