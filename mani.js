
// ===================
// Configuración
// ===================
const numeroWhatsApp = "573017503732"; // Cambia por tu número con código de país sin +

// ===================
// Menú - edita aquí tus productos
// ===================
const menu = [
  {
    nombre: "Clásica",
    precio: "18.000",
    desc: "Carne, lechuga, tomate, queso cheddar",
    img: "https://images.hambu4.webp"
  },
  {
    nombre: "Bacon BBQ",
    precio: "22.000",
    desc: "Carne, bacon, salsa BBQ, cebolla crispy",
    img: "https://image.hanbu1.jpg"
  },
  {
    nombre: "Doble Cheese",
    precio: "25.000",
    desc: "Doble carne, doble queso cheddar fundido",
    img: "https://images.hambu3.webp"
  },
  {
    nombre: "Veggie",
    precio: "20.000",
    desc: "Hamburguesa de lentejas, aguacate, vegetales",
    img: "https://image.hambu2.jpg"
  }
];

// ===================
// Cargar menú en el HTML
// ===================
function cargarMenu() {
  const contenedor = document.getElementById('menu-items');
  if (!contenedor) return;

  contenedor.innerHTML = menu.map((item, i) => `
    <div class="col-md-6 col-lg-3">
      <div class="menu-card" onclick="seleccionarProducto(${i})">
        <img src="${item.img}" alt="${item.nombre}" loading="lazy">
        <div class="menu-card-content">
          <h5>${item.nombre}</h5>
          <p class="text-secondary small">${item.desc}</p>
          <strong class="text-warning">$${item.precio}</strong>
        </div>
      </div>
    </div>
  `).join('');
}

// ===================
// Seleccionar producto
// ===================
function seleccionarProducto(i) {
  document.querySelectorAll('.menu-card').forEach(c => c.classList.remove('selected'));
  document.querySelectorAll('.menu-card')[i].classList.add('selected');
  
  const item = menu[i];
  document.getElementById('producto').value = `${item.nombre} - $${item.precio}`;
}

// ===================
// Manejo de tipo de entrega
// ===================
function initDeliveryOptions() {
  document.querySelectorAll('.delivery-option').forEach(option => {
    option.addEventListener('click', function() {
      document.querySelectorAll('.delivery-option').forEach(o => o.classList.remove('selected'));
      this.classList.add('selected');
      
      const tipo = this.dataset.tipo;
      document.getElementById('tipo-entrega').value = tipo;
      document.getElementById('campo-direccion').style.display = tipo === 'Domicilio' ? 'block' : 'none';
    });
  });
}

// ===================
// Enviar pedido a WhatsApp
// ===================
function initForm() {
  const form = document.getElementById('form-pedido');
  if (!form) return;

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const producto = document.getElementById('producto').value;
    if (!producto) {
      alert('Selecciona una hamburguesa del menú');
      return;
    }
    
    const nombre = document.getElementById('nombre').value;
    const telefono = document.getElementById('telefono').value;
    const tipoEntrega = document.getElementById('tipo-entrega').value;
    const direccion = document.getElementById('direccion').value;
    const notas = document.getElementById('notas').value;
    
    // Armar mensaje para WhatsApp
    const texto = `*Nuevo pedido Burger House*%0A%0A🍔 Producto: ${producto}%0A🚚 Entrega: ${tipoEntrega}%0A👤 Nombre: ${nombre}%0A📱 Celular: ${telefono}%0A📍 Dirección: ${direccion || 'Recoge en tienda'}%0A📝 Notas: ${notas || 'Ninguna'}`;
    
    window.open(`https://wa.me/${numeroWhatsApp}?text=${texto}`, '_blank');
    
    // Guardar en historial local
    guardarPedido({ 
      nombre, 
      telefono, 
      producto, 
      tipoEntrega, 
      direccion, 
      fecha: new Date().toLocaleString('es-CO') 
    });
    
    mostrarHistorial();
    form.reset();
    document.getElementById('producto').value = '';
    document.querySelectorAll('.menu-card').forEach(c => c.classList.remove('selected'));
  });
}

// ===================
// Historial con localStorage
// ===================
function guardarPedido(pedido) {
  let historial = JSON.parse(localStorage.getItem('pedidosBurger') || '[]');
  historial.unshift(pedido);
  localStorage.setItem('pedidosBurger', JSON.stringify(historial.slice(0, 15))); // últimos 15
}

function mostrarHistorial() {
  const historial = JSON.parse(localStorage.getItem('pedidosBurger') || '[]');
  const contenedor = document.getElementById('historial');
  
  if (!contenedor) return;
  
  if (historial.length === 0) {
    contenedor.innerHTML = '<p class="text-secondary mb-0">Aún no hay pedidos</p>';
    return;
  }
  
  contenedor.innerHTML = historial.map(p => `
    <div class="pedido-item">
      <div class="d-flex justify-content-between">
        <strong>${p.nombre}</strong>
        <small class="text-secondary">${p.fecha}</small>
      </div>
      <div class="text-secondary">${p.producto}</div>
      <div class="text-secondary small">${p.tipoEntrega} - ${p.direccion || 'Recoger'}</div>
    </div>
  `).join('');
}

// ===================
// Inicializar todo al cargar
// ===================
document.addEventListener('DOMContentLoaded', () => {
  cargarMenu();
  initDeliveryOptions();
  initForm();
  mostrarHistorial();
});
