const estado = {
    carrito: [],
    carritoAbierto: false,
    modalProductoAbierto: false,
    mensajeCompraAbierto: false
};

// Elementos del DOM
const elementos = {
    menuToggle: document.getElementById('menuToggle'),
    navMenu: document.getElementById('navMenu'),
    cartToggle: document.getElementById('cartToggle'),
    cartCount: document.getElementById('cartCount'),
    cartSidebar: document.getElementById('cartSidebar'),
    closeCart: document.getElementById('closeCart'),
    cartItems: document.getElementById('cartItems'),
    cartTotal: document.getElementById('cartTotal'),
    checkoutBtn: document.getElementById('checkoutBtn'),
    productsGrid: document.getElementById('productsGrid'),
    overlay: document.getElementById('overlay'),
    productModal: document.getElementById('productModal'),
    closeModal: document.getElementById('closeModal'),
    modalBody: document.getElementById('modalBody'),
    purchaseMessage: document.getElementById('purchaseMessage')
};

// Inicialización de la aplicación
function inicializar() {
    cargarProductos();
    cargarCarritoDesdeLocalStorage();
    actualizarInterfazCarrito();
    configurarEventListeners();
}

// Cargar productos en la interfaz
function cargarProductos() {
    elementos.productsGrid.innerHTML = '';
    
    productos.forEach(producto => {
        const productoCard = document.createElement('div');
        productoCard.className = 'product-card';
        productoCard.dataset.id = producto.id;
        
        productoCard.innerHTML = `
            <img src="${producto.imagen}" alt="${producto.nombre}" class="product-image">
            <div class="product-info">
                <h3 class="product-name">${producto.nombre}</h3>
                <p class="product-price">$${formatearPrecio(producto.precio)}</p>
                <button class="add-to-cart" data-id="${producto.id}">Agregar al carrito</button>
            </div>
        `;
        
        elementos.productsGrid.appendChild(productoCard);
    });
}

// Configurar event listeners
function configurarEventListeners() {
    // Menú hamburguesa
    elementos.menuToggle.addEventListener('click', toggleMenu);
    
    // Carrito
    elementos.cartToggle.addEventListener('click', toggleCarrito);
    elementos.closeCart.addEventListener('click', toggleCarrito);
    
    // Overlay para cerrar menús
    elementos.overlay.addEventListener('click', () => {
        if (estado.carritoAbierto) toggleCarrito();
        if (estado.modalProductoAbierto) cerrarModalProducto();
        if (estado.mensajeCompraAbierto) cerrarMensajeCompra();
        toggleMenu(false);
    });
    
    // Productos
    elementos.productsGrid.addEventListener('click', (e) => {
        const productoCard = e.target.closest('.product-card');
        const btnAgregar = e.target.closest('.add-to-cart');
        
        if (productoCard && !btnAgregar) {
            const id = parseInt(productoCard.dataset.id);
            abrirModalProducto(id);
        }
        
        if (btnAgregar) {
            const id = parseInt(btnAgregar.dataset.id);
            agregarAlCarrito(id);
            e.stopPropagation();
        }
    });
    
    // Modal producto
    elementos.closeModal.addEventListener('click', cerrarModalProducto);
    elementos.productModal.addEventListener('click', (e) => {
        if (e.target === elementos.productModal) {
            cerrarModalProducto();
        }
    });
    
    // Botón comprar
    elementos.checkoutBtn.addEventListener('click', procesarCompra);
    
    // Cerrar con tecla Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (estado.carritoAbierto) toggleCarrito();
            if (estado.modalProductoAbierto) cerrarModalProducto();
            if (estado.mensajeCompraAbierto) cerrarMensajeCompra();
            toggleMenu(false);
        }
    });
}

// Funciones del menú
function toggleMenu(abrir) {
    if (abrir === undefined) {
        elementos.navMenu.classList.toggle('active');
        elementos.overlay.classList.toggle('active');
    } else {
        elementos.navMenu.classList.toggle('active', abrir);
        elementos.overlay.classList.toggle('active', abrir);
    }
}

// Funciones del carrito
function toggleCarrito() {
    estado.carritoAbierto = !estado.carritoAbierto;
    elementos.cartSidebar.classList.toggle('active', estado.carritoAbierto);
    elementos.overlay.classList.toggle('active', estado.carritoAbierto);
}

function agregarAlCarrito(id) {
    const producto = productos.find(p => p.id === id);
    if (!producto) return;
    
    const itemExistente = estado.carrito.find(item => item.id === id);
    
    if (itemExistente) {
        itemExistente.cantidad += 1;
    } else {
        estado.carrito.push({
            ...producto,
            cantidad: 1
        });
    }
    
    guardarCarritoEnLocalStorage();
    actualizarInterfazCarrito();
    
    // Mostrar feedback visual sin abrir el carrito
    mostrarFeedbackAgregado(producto.nombre);
}

function mostrarFeedbackAgregado(nombreProducto) {
    // Crear un elemento de feedback temporal
    const feedback = document.createElement('div');
    feedback.className = 'feedback-agregado';
    feedback.textContent = `✓ ${nombreProducto} agregado al carrito`;
    feedback.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #27ae60;
        color: white;
        padding: 10px 15px;
        border-radius: 4px;
        box-shadow: 0 2px 5px rgba(0,0,0,0.2);
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(feedback);
    
    // Remover después de 2 segundos
    setTimeout(() => {
        feedback.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (document.body.contains(feedback)) {
                document.body.removeChild(feedback);
            }
        }, 300);
    }, 2000);
}

// Agregar estilos de animación para el feedback
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

function eliminarDelCarrito(id) {
    estado.carrito = estado.carrito.filter(item => item.id !== id);
    guardarCarritoEnLocalStorage();
    actualizarInterfazCarrito();
}

function actualizarCantidad(id, nuevaCantidad) {
    if (nuevaCantidad < 1) {
        eliminarDelCarrito(id);
        return;
    }
    
    const item = estado.carrito.find(item => item.id === id);
    if (item) {
        item.cantidad = nuevaCantidad;
        guardarCarritoEnLocalStorage();
        actualizarInterfazCarrito();
    }
}

function calcularTotal() {
    return estado.carrito.reduce((total, item) => total + (item.precio * item.cantidad), 0);
}

function vaciarCarrito() {
    estado.carrito = [];
    guardarCarritoEnLocalStorage();
    actualizarInterfazCarrito();
}

// Funciones de la interfaz del carrito
function actualizarInterfazCarrito() {
    // Actualizar contador del carrito - ocultar cuando es 0
    const totalItems = estado.carrito.reduce((total, item) => total + item.cantidad, 0);
    
    if (totalItems === 0) {
        elementos.cartCount.style.display = 'none';
        elementos.cartCount.textContent = '';
    } else {
        elementos.cartCount.style.display = 'flex';
        elementos.cartCount.textContent = totalItems;
    }
    
    // Actualizar contenido del carrito
    if (estado.carrito.length === 0) {
        elementos.cartItems.innerHTML = '<p class="empty-cart-message">No hay productos en el carrito</p>';
        elementos.cartTotal.textContent = '0';
        elementos.checkoutBtn.disabled = true;
        return;
    }
    
    elementos.checkoutBtn.disabled = false;
    
    let html = '';
    
    // Ordenar productos: más recientes primero
    const carritoOrdenado = [...estado.carrito].reverse();
    
    carritoOrdenado.forEach(item => {
        const totalItem = item.precio * item.cantidad;
        
        html += `
            <div class="cart-item" data-id="${item.id}">
                <img src="${item.imagen}" alt="${item.nombre}" class="cart-item-image">
                <div class="cart-item-details">
                    <h4 class="cart-item-name">${item.nombre}</h4>
                    <p class="cart-item-price">$${formatearPrecio(item.precio)}</p>
                    <div class="cart-item-controls">
                        <button class="quantity-btn btn-decrease" data-id="${item.id}">-</button>
                        <span class="quantity">${item.cantidad}</span>
                        <button class="quantity-btn btn-increase" data-id="${item.id}">+</button>
                        <span class="cart-item-total">$${formatearPrecio(totalItem)}</span>
                    </div>
                </div>
                <button class="remove-item" data-id="${item.id}" aria-label="Eliminar producto">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-trash">
                        <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
                        <path d="M4 7l16 0" />
                        <path d="M10 11l0 6" />
                        <path d="M14 11l0 6" />
                        <path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12" />
                        <path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3" />
                    </svg>
                </button>
            </div>
        `;
    });
    
    elementos.cartItems.innerHTML = html;
    elementos.cartTotal.textContent = formatearPrecio(calcularTotal());
    
    // Agregar event listeners a los botones de cantidad
    elementos.cartItems.querySelectorAll('.btn-decrease').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.target.dataset.id);
            const item = estado.carrito.find(item => item.id === id);
            if (item) {
                actualizarCantidad(id, item.cantidad - 1);
            }
        });
    });
    
    elementos.cartItems.querySelectorAll('.btn-increase').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.target.dataset.id);
            const item = estado.carrito.find(item => item.id === id);
            if (item) {
                actualizarCantidad(id, item.cantidad + 1);
            }
        });
    });
    
    // Agregar event listeners a los botones de eliminar - CORREGIDO
    elementos.cartItems.querySelectorAll('.remove-item').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.currentTarget.dataset.id);
            eliminarDelCarrito(id);
        });
    });
}

// Funciones de modales
function abrirModalProducto(id) {
    const producto = productos.find(p => p.id === id);
    if (!producto) return;
    
    elementos.modalBody.innerHTML = `
        <div class="modal-product">
            <div class="modal-product-image">
                <img src="${producto.imagen}" alt="${producto.nombre}">
            </div>
            <div class="modal-product-info">
                <h2 class="modal-product-name">${producto.nombre}</h2>
                <p class="modal-product-price">$${formatearPrecio(producto.precio)}</p>
                <p class="modal-product-description">${producto.descripcion}</p>
                <div class="modal-product-specs">${producto.especificaciones}</div>
            </div>
        </div>
    `;
    
    elementos.productModal.classList.add('active');
    elementos.overlay.classList.add('active');
    estado.modalProductoAbierto = true;
}

function cerrarModalProducto() {
    elementos.productModal.classList.remove('active');
    elementos.overlay.classList.remove('active');
    estado.modalProductoAbierto = false;
}

function abrirMensajeCompra() {
    elementos.purchaseMessage.classList.add('active');
    elementos.overlay.classList.add('active');
    estado.mensajeCompraAbierto = true;
}

function cerrarMensajeCompra() {
    elementos.purchaseMessage.classList.remove('active');
    elementos.overlay.classList.remove('active');
    estado.mensajeCompraAbierto = false;
}

function procesarCompra() {
    if (estado.carrito.length === 0) return;
    
    vaciarCarrito();
    toggleCarrito();
    abrirMensajeCompra();
    
    // Cerrar mensaje automáticamente después de 3 segundos
    setTimeout(() => {
        if (estado.mensajeCompraAbierto) {
            cerrarMensajeCompra();
        }
    }, 3000);
}

// Utilidades
function formatearPrecio(precio) {
    return precio.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

function guardarCarritoEnLocalStorage() {
    localStorage.setItem('carrito', JSON.stringify(estado.carrito));
}

function cargarCarritoDesdeLocalStorage() {
    const carritoGuardado = localStorage.getItem('carrito');
    if (carritoGuardado) {
        estado.carrito = JSON.parse(carritoGuardado);
    }
}

// Inicializar la aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', inicializar);