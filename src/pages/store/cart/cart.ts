import type { CartItem } from "../../../types/product";
import { updateQuantity, removeFromCart } from "../../../utils/cartLogic";

// 1. Selectores de los contenedores principales
const cartItemsContainer = document.getElementById('cartItemsContainer') as HTMLElement;
const totalPriceElement = document.getElementById('totalPrice') as HTMLElement;
const subtotalPriceElement = document.getElementById('subtotalPrice') as HTMLElement;
const clearCartBtn = document.getElementById('clearCart') as HTMLButtonElement;

/**
 * Función principal para dibujar el carrito [HU-P1-04]
 */
function renderCart(): void {
    // Recuperamos los datos del localStorage 
    const cart: CartItem[] = JSON.parse(localStorage.getItem('food_store_cart') || '[]');

    // Si el carrito está vacío, mostramos el mensaje informativo 
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div style="text-align:center; padding: 50px;">
                <p>Tu carrito está vacío.</p>
                <a href="../home/home.html" class="add-btn" style="text-decoration:none;">Ir a comprar</a>
            </div>`;
        updateTotalDisplay(0);
        return;
    }

    cartItemsContainer.innerHTML = '';
    let totalAcumulado = 0;

    // Iteramos sobre los productos guardados [HU-P1-04]
    cart.forEach((item: CartItem) => {
        const subtotal = item.product.precio * item.quantity;
        totalAcumulado += subtotal;

        const card = document.createElement('div');
        card.className = 'cart-item-card';

        // Usamos backticks para definir el HTML dinámico de forma limpia
        card.innerHTML = `
            <div class="item-info-main">
                <img src="https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=100&auto=format&fit=crop" 
                class="cart-item-img" alt="${item.product.nombre}">
                <div>
                    <h4>${item.product.nombre}</h4>
                    <small>${item.product.categorias[0].nombre}</small>
                    <p><strong>$${subtotal.toLocaleString('es-AR')}</strong></p>
                </div>
            </div>
            <div class="qty-controls">
                <button class="qty-btn" data-action="remove" data-id="${item.product.id}">-</button>
                <span>${item.quantity}</span>
                <button class="qty-btn" data-action="add" data-id="${item.product.id}">+</button>
            </div>
            <button class="delete-btn" data-id="${item.product.id}">Eliminar</button>
        `;
        cartItemsContainer.appendChild(card);
    });

    // Actualizamos el resumen de compra [HU-P1-05]
    updateTotalDisplay(totalAcumulado);
    // Volvemos a vincular los eventos de los nuevos botones
    setupCartListeners();
}

/**
 * Calcula y muestra el total en el formato de moneda local 
 */
function updateTotalDisplay(total: number): void {
    const formatted = total.toLocaleString('es-AR', { minimumFractionDigits: 2 });
    totalPriceElement.textContent = `$${formatted} `;
    subtotalPriceElement.textContent = `$${formatted} `;
}

/**
 * Vincula la lógica de los botones (Sumar, Restar, Eliminar)
 */
function setupCartListeners(): void {
    // Botones de cantidad (+ / -)
    document.querySelectorAll('.qty-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const target = e.target as HTMLButtonElement;
            const id = Number(target.getAttribute('data-id'));
            const action = target.getAttribute('data-action') as 'add' | 'remove';

            updateQuantity(id, action);
            renderCart(); // Refrescamos la vista
        });
    });

    // Botones de eliminar
    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = Number((e.target as HTMLButtonElement).getAttribute('data-id'));
            removeFromCart(id);
            renderCart();
        });
    });
}

// Botón para vaciar todo el carrito
clearCartBtn.addEventListener('click', () => {
    if (confirm("¿Estás seguro de que querés vaciar el carrito?")) {
        localStorage.removeItem('food_store_cart');
        renderCart();
    }
});

// Inicialización al cargar la página 
renderCart();