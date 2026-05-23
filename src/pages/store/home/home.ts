import { PRODUCTS, getCategories } from "../../../data/data";
import type { Product } from "../../../types/product";
import type { ICategory } from "../../../types/categoria";
import { addToCart } from "../../../utils/cartLogic"; // Asegurate de importar la función que creamos

const productsContainer = document.getElementById('productsContainer') as HTMLElement;
const categoryList = document.getElementById('categoryList') as HTMLUListElement;
const searchInput = document.getElementById('searchInput') as HTMLInputElement;

// Función para renderizar los productos
function renderProducts(productsList: Product[]) {
    productsContainer.innerHTML = '';

    if (productsList.length === 0) {
        productsContainer.innerHTML = '<p>No se encontraron productos con ese nombre.</p>'; //
        return;
    }

    productsList.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        // HU-P1-03: Cada tarjeta debe tener una acción visible para agregar 
        card.innerHTML = `
    <img src="https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=200&auto=format&fit=crop" 
        alt="${product.nombre}" 
        class="product-img">
    <h4>${product.nombre}</h4>
    <p class="description">${product.descripcion}</p>
    <span class="price">$${product.precio.toLocaleString('es-AR')}</span>
    <button class="add-btn" data-id="${product.id}">Agregar al carrito</button>
`;
        productsContainer.appendChild(card);
    });

    //  Vinculamos los eventos DESPUÉS de crear los elementos ---
    setupAddButtons();
}

// HU-P1-01: Lógica de Búsqueda 
searchInput.addEventListener('input', () => {
    const query = searchInput.value.toLowerCase();
    const filtered = PRODUCTS.filter(p => p.nombre.toLowerCase().includes(query));
    renderProducts(filtered);
});

// HU-P1-02: Lógica de Filtros por Categoría 
function renderCategories() {
    const categories = getCategories();

// --- Opción para ver todos ---
const allItem = document.createElement('li');
allItem.textContent = 'Todos';

allItem.addEventListener('click', () => {
    renderProducts(PRODUCTS);
});
categoryList.appendChild(allItem);

// --- Renderizado de categorías ---
categories.forEach((cat: ICategory) => {
    const li = document.createElement('li');
    li.textContent = cat.nombre;

    li.addEventListener('click', () => {
        const filtered = PRODUCTS.filter(p => 
            p.categorias.some((c: ICategory) => c.id === cat.id)
        );
        renderProducts(filtered);
    });
    categoryList.appendChild(li);
});
}
/**
 * Función para asignar el evento Click a los botones de agregar [HU-P1-03]
 */
function setupAddButtons() {
    const buttons = document.querySelectorAll('.add-btn');

    buttons.forEach(button => {
        button.addEventListener('click', (e) => {
            const target = e.target as HTMLButtonElement;
            const productId = Number(target.getAttribute('data-id'));

            // Buscamos el producto en la "base de datos" local 
            const product = PRODUCTS.find(p => p.id === productId);

            if (product) {
                // Invocamos la lógica de persistencia en localStorage 
                addToCart(product);
            }
        });
    });
}

// Inicialización
renderProducts(PRODUCTS);
renderCategories();