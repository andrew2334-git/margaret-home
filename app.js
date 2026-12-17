/* =========================================================
   MARGARET HOME AND DESIGNER - Lógica del sitio, carrito y sesión
   ========================================================= */

/* ---------- Catálogo de Productos ---------- */
const IMG_BASE = window.location.pathname.toLowerCase().includes('/html/') ? '../ima/' : 'ima/';
const prodImg = p => encodeURI(IMG_BASE + p.image);

const products = [
  {id:1,cat:'sala',image:'ppppp.jpg',w:638,h:480,badge:'Nuevo',name:'Sofá Milano Premium',short:'Tapizado italiano, madera maciza. 3 plazas.',price:72000,oldPrice:85000,discount:'15% OFF',rating:4.8,reviews:24,
   desc:'El Sofá Milano Premium es la pieza central perfecta para cualquier sala de estar. Confeccionado con tela italiana de primera calidad y una estructura de madera maciza seleccionada, combina comodidad excepcional con una estética contemporánea que resiste el paso del tiempo. Sus cojines de alta densidad mantienen su forma después de años de uso.',
   specs:[['Material','Tela italiana + Madera maciza'],['Plazas','3 personas'],['Dimensiones','220 × 90 × 85 cm'],['Color','Gris perla'],['Garantía','2 años'],['Entrega','5–7 días hábiles']],
   reviewList:[{author:'María G.',stars:5,text:'Increíble calidad, exactamente como en las fotos. Muy cómodo y elegante.'},{author:'Pedro R.',stars:5,text:'La entrega fue puntual y el sofá llegó perfectamente empacado.'},{author:'Ana L.',stars:4,text:'Muy buen producto, el color es un poco más oscuro de lo esperado.'}],extras:[2,3,4]},
  {id:2,cat:'sala',image:'images.jpg',w:447,h:447,badge:'Popular',name:'Sofá Nórdico',short:'Sillón individual en tela beige con patas cromadas.',price:28500,oldPrice:null,discount:null,rating:4.8,reviews:19,
   desc:'El Sofá Nórdico aporta calidez y confort a cualquier sala o rincón de lectura. Tapizado en tela texturizada color beige suave, cuenta con cojines de respaldo envolventes y patas metálicas estilizadas que facilitan la limpieza.',
   specs:[['Material','Tela lino texturizada + Estructura en pino'],['Plazas','1 persona'],['Dimensiones','95 × 88 × 82 cm'],['Color','Beige arena'],['Garantía','2 años'],['Entrega','3–5 días hábiles']],
   reviewList:[{author:'Laura M.',stars:5,text:'Muy cómodo y el tono beige combina con toda mi sala.'},{author:'José D.',stars:5,text:'Excelente acabado, llegó armado y listo para usar.'}],extras:[1,3,4]},
  {id:3,cat:'sala',image:'oli.jpg',w:554,h:554,badge:'Exclusivo',name:'Butaca Olivia',short:'Tapizado suave en tono cálido con patas de madera.',price:12750,oldPrice:null,discount:null,rating:4.9,reviews:28,
   desc:'La Butaca Olivia destaca por sus líneas curvas acogedoras y su tapizado en tela de tacto suave. Sus patas cónicas de madera natural le brindan estabilidad y un aire moderno ideal para salas, dormitorios o estudios.',
   specs:[['Material','Tela chenilla + Patas de madera natural'],['Dimensiones','78 × 76 × 80 cm'],['Color','Mostaza claro'],['Peso máximo','130 kg'],['Garantía','2 años'],['Entrega','3–5 días hábiles']],
   reviewList:[{author:'Ana R.',stars:5,text:'Hermosa butaca, le dio mucha vida a la esquina de mi sala.'},{author:'Carla M.',stars:5,text:'Súper cómoda y liviana para mover.'}],extras:[1,2,6]},
  {id:4,cat:'comedor',image:'mesaa.jpg',w:480,h:640,badge:null,name:'Comedor Verona',short:'Mesa redonda en madera oscura con 4 sillas tapizadas.',price:42900,oldPrice:null,discount:null,rating:4.9,reviews:21,
   desc:'El Comedor Verona es ideal para espacios acogedores que buscan elegancia sin ocupar demasiado espacio. Incluye una mesa circular con base pedestal central y cuatro sillas ergonómicas con respaldo curvo tapizado.',
   specs:[['Material','Madera tratada + Tapizado lino'],['Piezas','1 mesa redonda + 4 sillas'],['Diámetro mesa','110 cm'],['Capacidad','4 personas'],['Acabado','Nogal mate'],['Garantía','3 años']],
   reviewList:[{author:'Carlos P.',stars:5,text:'Las sillas son comodísimas y el tamaño es perfecto para mi apartamento.'},{author:'Elena S.',stars:5,text:'Acabado impecable, muy sólido.'}],extras:[5,1,3]},
  {id:5,cat:'comedor',image:'papa.jpg',w:554,h:554,badge:'Popular',name:'Mesa Oslo Extensible',short:'Roble natural, 160–220 cm. Juego con 6 sillas.',price:58000,oldPrice:65000,discount:'11% OFF',rating:4.9,reviews:18,
   desc:'La Mesa Oslo Extensible es la solución perfecta para comedores que necesitan flexibilidad sin sacrificar el estilo. Fabricada en roble natural macizo con acabado mate, se extiende fácilmente de 160 a 220 cm adaptándose desde cenas íntimas hasta grandes reuniones familiares.',
   specs:[['Material','Roble natural macizo'],['Tamaño normal','160 × 90 cm'],['Tamaño extendido','220 × 90 cm'],['Capacidad','6–8 personas'],['Acabado','Mate natural'],['Garantía','3 años']],
   reviewList:[{author:'Carlos M.',stars:5,text:'La mejor inversión para el comedor. Se extiende muy fácil y la madera es preciosa.'},{author:'Laura V.',stars:5,text:'Superó mis expectativas, la calidad es impresionante.'},{author:'Ramón T.',stars:4,text:'Hermosa mesa, el montaje tardó un poco pero valió la pena.'}],extras:[4,1,2]},
  {id:6,cat:'exterior',image:'mesedora.jpg',w:638,h:480,badge:'Nuevo',name:'Juego de Mecedoras Caribe',short:'Set de 4 mecedoras tejidas con cojines y mesa auxiliar.',price:34500,oldPrice:null,discount:null,rating:4.8,reviews:15,
   desc:'El Juego de Mecedoras Caribe transforma terrazas, galerías y salas familiares en un espacio de descanso. Incluye cuatro mecedoras resistentes de tejido artesanal con cojines acolchados removibles y mesa auxiliar central.',
   specs:[['Material','Estructura metálica tejida + Cojines impermeables'],['Piezas','4 mecedoras + 1 mesa central'],['Color cojines','Azul Caribe'],['Uso recomendado','Terraza, galería o sala'],['Mantenimiento','Fácil limpieza'],['Garantía','2 años']],
   reviewList:[{author:'Andrés V.',stars:5,text:'Súper cómodas para la terraza, los cojines son muy suaves.'},{author:'Mónica H.',stars:5,text:'Excelente calidad y el color azul resalta muchísimo.'}],extras:[3,2,4]},
  {id:7,cat:'dormitorio',image:'cama.jpg',w:447,h:447,badge:null,name:'Cama Venecia King',short:'Colchón ortopédico premium con base sommier dividida.',price:81000,oldPrice:95000,discount:'15% OFF',rating:4.7,reviews:31,
   desc:'La Cama Venecia King es sinónimo de lujo y descanso reparador. Su colchón de alta densidad con tecnología ortopédica ofrece soporte ergonómico, acompañado de una base tapizada resistente de diseño contemporáneo.',
   specs:[['Material','Tela acolchada + Base madera tratada'],['Tamaño','King Size (193 × 203 cm)'],['Base','Sommier dividido'],['Color base','Gris grafito'],['Altura total','62 cm'],['Garantía','2 años']],
   reviewList:[{author:'Sofía P.',stars:5,text:'Dormitorio transformado completamente. Súper cómoda para descansar.'},{author:'Diego F.',stars:5,text:'Excelente soporte y materiales muy firmes.'},{author:'Carmen B.',stars:4,text:'Muy buena calidad, el montaje requiere dos personas pero queda perfecta.'}],extras:[1,8,9]},
  {id:8,cat:'sala',image:'espejo.jpg',w:447,h:447,badge:'Exclusivo',name:'Espejo Art Deco',short:'Marco dorado artesanal, diseño escalonado elegante.',price:24500,oldPrice:null,discount:null,rating:4.9,reviews:12,
   desc:'El Espejo Art Deco es una pieza funcional que transforma cualquier pared. Su marco dorado con acabado satinado y silueta escalonada aporta elegancia contemporánea, ampliando visualmente el espacio y añadiendo luminosidad.',
   specs:[['Dimensiones','90 × 120 cm'],['Estilo','Art Deco escalonado'],['Marco','Metal dorado satinado'],['Grosor espejo','5 mm'],['Instalación','Pared (tornillos incluidos)'],['Garantía','1 año']],
   reviewList:[{author:'Isabella R.',stars:5,text:'Absolutamente hermoso. El dorado es elegante, no ordinario.'},{author:'Marcos A.',stars:5,text:'Llegó perfectamente protegido y se instaló muy fácilmente.'},{author:'Patricia L.',stars:5,text:'Es exactamente como en las fotos, quizás más bonito en persona.'}],extras:[1,9,3]},
  {id:9,cat:'decoracion',image:'jaron.jpg',w:453,h:441,badge:null,name:'Set Jarrones Nórdicos',short:'Cerámica artesanal en tonos arena con diseño orgánico.',price:12800,oldPrice:null,discount:null,rating:4.6,reviews:9,
   desc:'El Set Jarrones Nórdicos captura la esencia del diseño escandinavo: simplicidad, calidez y textura orgánica. Elaborados en cerámica mate color arena, forman una composición armoniosa sobre mesas de centro o consolas.',
   specs:[['Piezas','Set 2 jarrones entrelazados'],['Material','Cerámica artesanal mate'],['Color','Arena / Beige natural'],['Tamaño S','18 cm'],['Tamaño M','26 cm'],['Estilo','Nórdico contemporáneo']],
   reviewList:[{author:'Valentina C.',stars:5,text:'Son preciosos, exactamente el toque que necesitaba mi sala.'},{author:'Roberto M.',stars:4,text:'Muy buena calidad artesanal, el acabado mate luce increíble.'},{author:'Elena S.',stars:5,text:'Regalo perfecto. Vinieron bien empacados.'}],extras:[8,1,10]},
  {id:10,cat:'comedor',image:'lampara arco.jpg',w:447,h:447,badge:'Nuevo',name:'Lámpara Colgante Arco',short:'Línea LED minimalista en aluminio negro mate.',price:18200,oldPrice:null,discount:null,rating:4.8,reviews:15,
   desc:'La Lámpara Colgante Arco eleva la atmósfera de tu comedor o sala. Su perfil curvo minimalista en aluminio negro mate integra iluminación LED cálida de bajo consumo, ideal sobre mesas de comedor o islas de cocina.',
   specs:[['Material','Aluminio negro mate + Difusor LED'],['Largo','120 cm'],['Cable','Regulable hasta 150 cm'],['Iluminación','LED integrado 3000K'],['Potencia','36W bajo consumo'],['Garantía','1 año']],
   reviewList:[{author:'Andrés V.',stars:5,text:'Perfecta sobre la mesa del comedor. La luz cálida es fantástica.'},{author:'Mónica H.',stars:5,text:'Llegó antes de lo esperado y la instalación fue muy sencilla.'},{author:'Felipe O.',stars:4,text:'Muy elegante y moderna.'}],extras:[4,5,8]},
  {id:11,cat:'dormitorio',image:'mesita.jpg',w:447,h:447,badge:'Nuevo',name:'Mesita de Noche Ébano',short:'Madera maciza acabado carbón con 2 gavetas amplias.',price:14500,oldPrice:null,discount:null,rating:4.8,reviews:11,
   desc:'La Mesita de Noche Ébano combina practicidad y carácter rústico contemporáneo. Fabricada en madera maciza con acabado negro cepillado y tiradores metálicos clásicos, ofrece dos gavetas profundas para mantener tu dormitorio organizado.',
   specs:[['Material','Madera maciza cepillada'],['Dimensiones','55 × 45 × 60 cm'],['Almacenaje','2 gavetas con rieles metálicos'],['Color','Negro carbón'],['Tiradores','Metal oscuro'],['Garantía','2 años']],
   reviewList:[{author:'Lucía F.',stars:5,text:'Hermoso acabado en madera negra, muy firme y espaciosa.'},{author:'Gabriel N.',stars:5,text:'Combina perfecto con mi cama King.'}],extras:[7,9,8]},
  {id:12,cat:'comedor',image:'silla.jpg',w:554,h:554,badge:'Popular',name:'Silla Tapizada Brisa',short:'Estructura en madera nogal con asiento y respaldo acolchados.',price:9800,oldPrice:null,discount:null,rating:4.9,reviews:16,
   desc:'La Silla Tapizada Brisa ofrece ergonomía superior gracias a su respaldo alto envolvente y apoyabrazos en madera tono nogal. Tapizada en tela texturizada resistente a manchas, es perfecta para comedores, escritorios o salas de espera.',
   specs:[['Material','Madera nogal + Tela texturizada'],['Dimensiones','60 × 58 × 88 cm'],['Color tapizado','Gris menta suave'],['Peso máximo','135 kg'],['Apoyabrazos','Integrados en madera'],['Garantía','2 años']],
   reviewList:[{author:'Daniela P.',stars:5,text:'Súper cómoda para largas sobremesas, la tela es muy suave.'},{author:'Héctor R.',stars:5,text:'Excelente calidad de madera y tapicería.'}],extras:[4,5,2]}
];

const ITBIS = 0.18;
const CART_KEY = 'margaretHomeCart';
const USER_KEY = 'margaret_current_user';
const USERS_DB_KEY = 'margaret_registered_users';

let cart = loadCart();
let currentProduct = null;
let qty = 1;

/* ---------- Utilidades Generales ---------- */
const $ = id => document.getElementById(id);
const money = n => 'RD$' + Number(n).toLocaleString('es-DO');

function scroll2(id){
  if (id === 'tienda' && $('catalogGrid') && !$('catalogGrid').children.length) buildCatalog();
  if ($('detailView') && $('detailView').classList.contains('active')) goBack();
  setTimeout(() => $(id)?.scrollIntoView({behavior:'smooth'}), 80);
}
function openM(id){
  const el = $(id);
  if (el) el.classList.add('open');
}
function closeM(id){
  const el = $(id);
  if (el) el.classList.remove('open');
}
function showNotif(msg){
  const n = $('notif');
  if (!n) return;
  n.textContent = msg;
  n.classList.add('show');
  clearTimeout(showNotif.t);
  showNotif.t = setTimeout(() => n.classList.remove('show'), 3000);
}

/* =========================================================
   GESTIÓN DE SESIÓN Y USUARIOS (LocalStorage / Listo para BD)
   ========================================================= */
function getCurrentUser(){
  try{
    const u = JSON.parse(localStorage.getItem(USER_KEY));
    return (u && u.nombre) ? u : null;
  }catch(e){
    return null;
  }
}

function setCurrentUser(user){
  if (user) {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(USER_KEY);
  }
  updateUserUI();
}

function getUsersDB(){
  try{
    const list = JSON.parse(localStorage.getItem(USERS_DB_KEY));
    return Array.isArray(list) ? list : [];
  }catch(e){
    return [];
  }
}

function saveUsersDB(list){
  try{
    localStorage.setItem(USERS_DB_KEY, JSON.stringify(list));
  }catch(e){}
}

function updateUserUI(){
  const user = getCurrentUser();
  const navContainer = $('navAuthContainer');
  const navContainerDetail = $('navAuthContainerDetail');

  const authHtml = user ? `
    <div class="user-pill">
      <span class="user-name">Hola, ${user.nombre}</span>
      <button type="button" class="btn-logout" onclick="doLogout()">Cerrar Sesión</button>
    </div>
  ` : `
    <button type="button" class="nav-btn" onclick="openM('authModal')">Acceder</button>
  `;

  if (navContainer && (user || navContainer.querySelector('.user-pill'))) navContainer.innerHTML = authHtml;
  if (navContainerDetail && (user || navContainerDetail.querySelector('.user-pill'))) navContainerDetail.innerHTML = authHtml;

  // Auto-completar formulario de proveedor / vendedor si el usuario está logueado
  if (user) {
    const sV = $('sV');
    const sEmail = $('sEmail');
    const sDir = $('sDir');
    const sT = $('sT');
    
    if (sV && !sV.value) sV.value = `${user.nombre} ${user.apellido || ''}`.trim();
    if (sEmail && !sEmail.value) sEmail.value = user.correo || '';
    if (sDir && !sDir.value) {
      const parts = [user.direccion_calle, user.ciudad, user.provincia].filter(Boolean);
      sDir.value = parts.join(', ');
    }
    if (sT && !sT.value) sT.value = user.telefono || '';

    // Auto-completar modal de checkout si está presente
    const oN = $('oN'), oT = $('oT'), oD = $('oD');
    if (oN && !oN.value) oN.value = `${user.nombre} ${user.apellido || ''}`.trim();
    if (oT && !oT.value) oT.value = user.telefono || '';
    if (oD && !oD.value) {
      const parts = [user.direccion_calle, user.ciudad, user.provincia].filter(Boolean);
      oD.value = parts.join(', ');
    }
  }
}

function doLogout(){
  if (confirm('¿Deseas cerrar tu sesión?')) {
    setCurrentUser(null);
    showNotif('Sesión cerrada correctamente.');
  }
}

function openAccountModal(){
  const user = getCurrentUser();
  if (user) {
    alert(`Cuenta Activa:\n\nNombre: ${user.nombre} ${user.apellido || ''}\nCorreo: ${user.correo}\nTeléfono: ${user.telefono || 'No registrado'}\nDirección: ${user.direccion_calle || ''}, ${user.ciudad || ''}`);
  } else {
    openM('authModal');
  }
}

/* =========================================================
   CARRITO DE COMPRAS
   ========================================================= */
function loadCart(){
  try{
    const data = JSON.parse(localStorage.getItem(CART_KEY));
    return Array.isArray(data) ? data : [];
  }catch(e){ return []; }
}

function saveCart(){
  try{ localStorage.setItem(CART_KEY, JSON.stringify(cart)); }catch(e){}
  updateBadges();
}

function updateBadges(){
  const total = cart.reduce((a,c) => a + c.qty, 0);
  document.querySelectorAll('.cart-badge').forEach(b => b.textContent = total);
}

function addToCart(id, q = 1, notify = true){
  const p = products.find(x => x.id === id);
  if (!p) return;
  const line = cart.find(c => c.id === id);
  if (line) line.qty += q;
  else cart.push({id:p.id, qty:q});
  saveCart();
  if (notify) showNotif(p.name + ' agregado al carrito');
  if ($('cartModal') && $('cartModal').classList.contains('open')) renderCart();
}

function changeCartQty(id, delta){
  const line = cart.find(c => c.id === id);
  if (!line) return;
  line.qty += delta;
  if (line.qty <= 0) cart = cart.filter(c => c.id !== id);
  saveCart();
  renderCart();
}

function removeFromCart(id){
  cart = cart.filter(c => c.id !== id);
  saveCart();
  renderCart();
}

function clearCart(){
  if (!cart.length) return;
  if (!confirm('¿Vaciar todo el carrito?')) return;
  cart = [];
  saveCart();
  renderCart();
}

function cartTotals(){
  const subtotal = cart.reduce((a,c) => {
    const p = products.find(x => x.id === c.id);
    return a + (p ? p.price * c.qty : 0);
  }, 0);
  const base = Math.round(subtotal / (1 + ITBIS));
  return {total: subtotal, base, itbis: subtotal - base};
}

function openCart(){ renderCart(); openM('cartModal'); }
function closeCart(){ closeM('cartModal'); }

function renderCart(){
  const items = $('cartItems'), summary = $('cartSummary'), actions = $('cartActions');
  if (!items || !summary || !actions) return;
  
  if (!cart.length){
    items.innerHTML = '<div class="cart-empty">Tu carrito está vacío</div>';
    summary.innerHTML = '';
    actions.style.display = 'none';
    return;
  }
  actions.style.display = 'flex';
  items.innerHTML = cart.map(c => {
    const p = products.find(x => x.id === c.id);
    if (!p) return '';
    return `
      <div class="cart-item">
        <div class="cart-item-icon"><img src="${prodImg(p)}" alt="${p.name}" width="${p.w}" height="${p.h}" loading="lazy" decoding="async"></div>
        <div class="cart-item-info">
          <div class="cart-item-name">${p.name}</div>
          <div class="cart-item-unit">${money(p.price)} c/u</div>
          <div class="cart-qty">
            <button type="button" onclick="changeCartQty(${p.id},-1)" aria-label="Restar cantidad de ${p.name}">−</button>
            <span>${c.qty}</span>
            <button type="button" onclick="changeCartQty(${p.id},1)" aria-label="Sumar cantidad de ${p.name}">+</button>
          </div>
        </div>
        <div class="cart-line-total">${money(p.price * c.qty)}</div>
        <button type="button" class="cart-remove" onclick="removeFromCart(${p.id})" aria-label="Eliminar ${p.name}">✕</button>
      </div>`;
  }).join('');
  const t = cartTotals();
  summary.innerHTML = `
    <div class="cart-summary">
      <div class="cart-line"><span>Subtotal (sin ITBIS)</span><span>${money(t.base)}</span></div>
      <div class="cart-line"><span>ITBIS 18%</span><span>${money(t.itbis)}</span></div>
      <div class="cart-total-row"><span>Total</span><span>${money(t.total)}</span></div>
    </div>`;
}

/* =========================================================
   RESTRICCIONES DE COMPRA Y VENTA (SOLO USUARIOS AUTENTICADOS)
   ========================================================= */

/* 1. Finalizar compra desde el carrito */
function goCheckout(){
  if (!cart.length) return;
  
  const user = getCurrentUser();
  if (!user) {
    closeCart();
    showNotif('Debes iniciar sesión para realizar una compra.');
    openM('authModal');
    return;
  }

  closeCart();
  $('checkoutTotal').textContent = money(cartTotals().total);

  // Pre-llenar datos del usuario autenticado
  if ($('oN')) $('oN').value = `${user.nombre} ${user.apellido || ''}`.trim();
  if ($('oT')) $('oT').value = user.telefono || '';
  if ($('oD')) {
    const dir = [user.direccion_calle, user.ciudad, user.provincia].filter(Boolean).join(', ');
    $('oD').value = dir;
  }
  openM('checkoutModal');
}

/* 2. Compra directa desde la vista de detalle */
function buyNow(id, q){
  const user = getCurrentUser();
  if (!user) {
    showNotif('Debes iniciar sesión para realizar una compra.');
    openM('authModal');
    return;
  }
  addToCart(id, q, false);
  goCheckout();
}

/* 3. Confirmar pedido en modal de checkout */
async function confirmOrder(){
  const user = getCurrentUser();
  if (!user) {
    closeM('checkoutModal');
    showNotif('Debes iniciar sesión para confirmar el pedido.');
    openM('authModal');
    return;
  }

  const nombre = $('oN').value.trim(), tel = $('oT').value.trim(),
        dir = $('oD').value.trim(), pago = $('oP').value;
  if (!nombre || !tel || !dir || !pago) return alert('Completa todos los campos para confirmar el pedido.');

  const pedido = {
    id_cliente: user.id_cliente || 1,
    cliente: nombre, telefono: tel, direccion: dir, metodoPago: pago,
    total: cartTotals().total,
    fecha: new Date().toISOString().split('T')[0],
    detalle: cart.map(c => {
      const p = products.find(x => x.id === c.id);
      return {productoId:p.id, producto:p.name, cantidad:c.qty, precioUnitario:p.price};
    })
  };

  await apiCall('pedidos/crear', pedido);
  cart = [];
  saveCart();
  showOk('orderOk', 'checkoutModal');
  showNotif('¡Pedido recibido con éxito! Te contactaremos.');
}

/* =========================================================
   CATÁLOGO Y DETALLE DE PRODUCTO
   ========================================================= */
function buildCatalog(){
  const grid = $('catalogGrid');
  if (!grid || grid.dataset.built) return;
  grid.dataset.built = '1';
  grid.innerHTML = products.map(p => `
    <article class="prod-card" data-cat="${p.cat}">
      <div class="prod-img" role="button" tabindex="0" data-action="view" data-id="${p.id}" aria-label="Ver detalles de ${p.name}">
        <img src="${prodImg(p)}" alt="${p.name}" width="${p.w}" height="${p.h}" loading="lazy" decoding="async">${p.badge ? `<div class="prod-badge">${p.badge}</div>` : ''}
      </div>
      <div class="prod-info">
        <div class="prod-cat">${p.cat}</div>
        <div class="prod-name">${p.name}</div>
        <div class="prod-short">${p.short}</div>
        <div class="prod-footer">
          <div class="prod-price">${p.oldPrice ? `<span class="prod-old">${money(p.oldPrice)}</span>` : ''}${money(p.price)}</div>
          <div class="prod-actions">
            <button type="button" class="btn-ver" data-action="view" data-id="${p.id}" aria-label="Ver ${p.name}">VER</button>
            <button type="button" class="btn-carrito" data-action="cart" data-id="${p.id}" aria-label="+ Carrito: ${p.name}">+ Carrito</button>
          </div>
        </div>
      </div>
    </article>`).join('');
}

function filterP(cat, btn){
  if ($('catalogGrid') && !$('catalogGrid').children.length) buildCatalog();
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.prod-card').forEach(c => {
    c.style.display = (cat === 'all' || c.dataset.cat === cat) ? 'block' : 'none';
  });
}

function showProduct(id){
  currentProduct = products.find(p => p.id === id);
  if (!currentProduct) return;
  qty = 1;
  $('mainView').classList.remove('active');
  $('detailView').classList.add('active');
  renderDetail(); renderTabs(); renderRelated();
  window.scrollTo(0,0);
}

function goBack(){
  $('detailView').classList.remove('active');
  $('mainView').classList.add('active');
  window.scrollTo(0,0);
}

function renderDetail(){
  const p = currentProduct;
  $('detailGrid').innerHTML = `
    <div class="detail-gallery">
      ${p.badge ? `<div class="detail-badge">${p.badge}</div>` : ''}
      <div class="detail-main-img"><img src="${prodImg(p)}" alt="${p.name}" width="${p.w}" height="${p.h}" decoding="async"></div>
    </div>
    <div class="detail-info">
      <div class="detail-cat">${p.cat}</div>
      <h1 class="detail-name">${p.name}</h1>
      <div><span class="stars" aria-hidden="true">${'★'.repeat(Math.floor(p.rating))}${'☆'.repeat(5 - Math.floor(p.rating))}</span><span class="rating-text">${p.rating} · ${p.reviews} reseñas</span></div>
      <div class="detail-price-block">
        ${p.oldPrice ? `<span class="detail-old">${money(p.oldPrice)}</span>` : ''}
        <span class="detail-price">${money(p.price)}</span>
        ${p.discount ? `<span class="detail-discount">${p.discount}</span>` : ''}
        <div style="font-size:11px;color:#525252;margin-top:3px;font-family:Arial,sans-serif">Precio incluye ITBIS</div>
      </div>
      <p class="detail-desc">${p.short}</p>
      <div class="qty-row">
        <label for="qtyVal">Cantidad</label>
        <div class="qty-ctrl">
          <button type="button" class="qty-btn" onclick="changeQty(-1)" aria-label="Restar cantidad">−</button>
          <input class="qty-val" id="qtyVal" type="text" value="1" readonly aria-label="Cantidad">
          <button type="button" class="qty-btn" onclick="changeQty(1)" aria-label="Sumar cantidad">+</button>
        </div>
      </div>
      <div class="detail-actions">
        <button type="button" class="btn-buy" onclick="addToCart(${p.id}, qty)">Agregar al Carrito</button>
        <button type="button" class="btn-outline" onclick="buyNow(${p.id}, qty)">Comprar ahora</button>
      </div>
      <div class="trust-row">
        <span class="trust-item">Envío 5–7 días</span>
        <span class="trust-item">30 días devolución</span>
        <span class="trust-item">Garantía incluida</span>
      </div>
    </div>`;
}

function renderTabs(){
  const p = currentProduct;
  $('tabDesc').innerHTML = `<p>${p.desc}</p>`;
  $('tabSpecs').innerHTML = `<table style="width:100%;border-collapse:collapse">${p.specs.map(([k,v]) =>
    `<tr style="border-bottom:1px solid #f0f0f0"><td style="padding:7px 0;color:#525252;width:45%">${k}</td><td style="font-weight:bold;color:#1a1a1a">${v}</td></tr>`).join('')}</table>`;
  $('tabReviews').innerHTML = p.reviewList.map(r =>
    `<div class="review-item"><div class="review-author">${r.author} <span class="stars" aria-label="${r.stars} de 5 estrellas">${'★'.repeat(r.stars)}</span></div><p>${r.text}</p></div>`).join('');
  document.querySelectorAll('.tab-nav-btn').forEach((b,i) => b.classList.toggle('active', i === 0));
  document.querySelectorAll('.tab-content').forEach((c,i) => c.classList.toggle('active', i === 0));
}

function renderRelated(){
  $('relatedGrid').innerHTML = currentProduct.extras.map(id => {
    const r = products.find(x => x.id === id);
    if (!r) return '';
    return `<div class="related-card" role="button" tabindex="0" aria-label="Ver ${r.name}" onclick="showProduct(${r.id})" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();showProduct(${r.id});}"><div class="related-img"><img src="${prodImg(r)}" alt="${r.name}" width="${r.w}" height="${r.h}" loading="lazy" decoding="async"></div><div class="related-body"><div class="related-name">${r.name}</div><div class="related-price">${money(r.price)}</div></div></div>`;
  }).join('');
}

function switchTab(name, btn){
  document.querySelectorAll('.tab-nav-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
  $('tab' + name).classList.add('active');
}

function changeQty(d){
  qty = Math.max(1, qty + d);
  $('qtyVal').value = qty;
}

/* =========================================================
   FORMULARIOS Y CONEXIÓN CON BACKEND / SQL SERVER
   ========================================================= */
function swTab(t, btn){
  document.querySelectorAll('.tab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.tp').forEach(p => p.classList.remove('active'));
  $(t === 'login' ? 'loginPanel' : 'registerPanel').classList.add('active');
}

function showOk(id, closeId){
  const el = $(id);
  if (!el) return;
  el.style.display = 'block';
  setTimeout(() => {
    el.style.display = 'none';
    if (closeId) closeM(closeId);
  }, closeId ? 1800 : 3000);
}

/* Base de llamada API (preparada para Node / Express / SQL Server en entorno local) */
async function apiCall(ep, data){
  const isLocal = location.hostname === 'localhost' || location.hostname === '127.0.0.1';
  if (isLocal) {
    try{
      const res = await fetch('http://localhost:3000/api/' + ep, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(data)
      });
      if (res.ok) return await res.json();
    }catch(e){}
  }
  return { success: true };
}

/* Inicio de Sesión */
async function doLogin(){
  const email = $('lE').value.trim();
  const pass = $('lP').value;
  if (!email || !pass) return alert('Por favor, ingresa tu correo y contraseña.');

  // Buscar en la base de datos local de usuarios registrados
  const users = getUsersDB();
  let user = users.find(u => u.correo && u.correo.toLowerCase() === email.toLowerCase());

  if (!user) {
    // Si es un usuario nuevo en sesión de prueba, creamos el perfil temporal
    user = {
      id_cliente: Date.now(),
      nombre: email.split('@')[0],
      apellido: '',
      correo: email,
      direccion_calle: 'Santiago',
      ciudad: 'Santiago',
      provincia: 'Santiago',
      telefono: '809-000-0000'
    };
    users.push(user);
    saveUsersDB(users);
  } else if (user.password && user.password !== pass) {
    return alert('Contraseña incorrecta.');
  }

  await apiCall('usuarios/login', {correo: email, contrasena: pass});
  setCurrentUser(user);
  showOk('loginOk', 'authModal');
  showNotif(`¡Bienvenido de vuelta, ${user.nombre}!`);
  $('lE').value = '';
  $('lP').value = '';
}

/* Registro de Clientes (conforme a tablas Cliente, Ciudad y Provincia) */
async function doRegister(){
  const nombre = $('rN').value.trim();
  const apellido = $('rA').value.trim();
  const dir = $('rDir').value.trim();
  const ciudad = $('rCiudad').value.trim();
  const prov = $('rProv').value.trim();
  const email = $('rE').value.trim();
  const tel = $('rT').value.trim();
  const pass = $('rP').value;

  if (!nombre || !apellido || !email || !pass) {
    return alert('Por favor completa todos los campos obligatorios (Nombre, Apellido, Correo, Contraseña).');
  }
  if (pass.length < 6) {
    return alert('La contraseña debe tener al menos 6 caracteres.');
  }

  const newUser = {
    id_cliente: Date.now(),
    nombre,
    apellido,
    direccion_calle: dir || 'Calle Principal',
    ciudad: ciudad || 'Santiago',
    provincia: prov || 'Santiago',
    correo: email,
    telefono: tel || '809-000-0000',
    password: pass
  };

  const users = getUsersDB();
  const exists = users.find(u => u.correo && u.correo.toLowerCase() === email.toLowerCase());
  if (exists) {
    return alert('Este correo ya se encuentra registrado. Por favor inicia sesión.');
  }

  users.push(newUser);
  saveUsersDB(users);

  await apiCall('usuarios/registrar', {
    nombre,
    apellido,
    direccion_calle: newUser.direccion_calle,
    ciudad: newUser.ciudad,
    provincia: newUser.provincia,
    correo: email,
    telefono: newUser.telefono,
    contrasena: pass
  });

  setCurrentUser(newUser);
  showOk('registerOk', 'authModal');
  showNotif(`¡Cuenta creada! Bienvenido a Margaret Home, ${newUser.nombre}.`);
  
  ['rN','rA','rDir','rCiudad','rProv','rE','rT','rP'].forEach(id => {
    if ($(id)) $(id).value = '';
  });
}

/* Publicar Solicitud de Proveedor (adaptado a la tabla Proveedor de SQL Server) */
async function sellItem(){
  const user = getCurrentUser();
  if (!user) {
    showNotif('Debes iniciar sesión para publicar una solicitud de proveedor.');
    openM('authModal');
    return;
  }

  const nombre = $('sV').value.trim();
  const telefono = $('sT').value.trim();
  const correo = $('sEmail').value.trim();
  const direccion = $('sDir').value.trim();
  const mueble = $('sN').value.trim();
  const categoria = $('sC').value;
  const precio = $('sP').value;
  const descripcion = $('sD').value.trim();

  if (!nombre || !telefono || !correo || !direccion || !mueble || !categoria || !precio) {
    return alert('Por favor completa los datos del proveedor y los detalles del mueble.');
  }

  const proveedorData = {
    nombre: nombre.substring(0, 45),
    direccion: direccion.substring(0, 50),
    correo: correo.substring(0, 50),
    Numero_contacto: telefono.substring(0, 20),
    mueble,
    categoria,
    precio: parseFloat(precio),
    descripcion
  };

  await apiCall('productos/publicar', proveedorData);
  showOk('sellOk', null);
  showNotif('¡Solicitud de proveedor enviada con éxito!');

  // Limpiar campos del mueble pero mantener datos de contacto
  $('sN').value = '';
  $('sP').value = '';
  $('sD').value = '';
  $('sC').value = '';
}

/* Cotización */
async function doQuote(){
  const n = $('qN').value.trim(), s = $('qS').value, e = $('qE').value.trim(), m = $('qM').value.trim();
  if (!n || !s || !e) return alert('Completa los campos requeridos.');
  await apiCall('cotizaciones/crear', {nombre:n, servicio:s, email:e, mensaje:m});
  showOk('quoteOk', 'cotizacionModal');
  showNotif('Solicitud de cotización enviada.');
  ['qN','qE','qM'].forEach(i => { if ($(i)) $(i).value = ''; });
  if ($('qS')) $('qS').value = '';
}

/* Contacto */
async function sendContact(){
  const n = $('cN').value.trim(), a = $('cA').value.trim(), e = $('cE').value.trim(), s = $('cS').value, m = $('cM').value.trim();
  if (!n || !e || !m) return alert('Completa los campos requeridos.');
  await apiCall('contactos/crear', {nombre:n, apellido:a, email:e, asunto:s, mensaje:m});
  showOk('contactOk', null);
  showNotif('Mensaje enviado correctamente.');
  ['cN','cA','cE','cM'].forEach(i => { if ($(i)) $(i).value = ''; });
  if ($('cS')) $('cS').value = '';
}

/* ---------- Inicialización al cargar la página (una sola ejecución) ---------- */
function initCatalogLazy(){
  const grid = $('catalogGrid');
  if (grid && !grid.dataset.delegated) {
    grid.dataset.delegated = '1';
    grid.addEventListener('click', e => {
      const target = e.target.closest('[data-action]');
      if (!target) return;
      const id = Number(target.dataset.id);
      if (target.dataset.action === 'view') showProduct(id);
      else if (target.dataset.action === 'cart') addToCart(id);
    });
    grid.addEventListener('keydown', e => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const target = e.target.closest('[data-action="view"]');
      if (!target) return;
      e.preventDefault();
      showProduct(Number(target.dataset.id));
    });
  }

  const tienda = $('tienda');
  if (!tienda) return;
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(entries => {
      if (entries.some(en => en.isIntersecting)) {
        obs.disconnect();
        buildCatalog();
      }
    }, { rootMargin: '600px 0px' });
    obs.observe(tienda);
  } else {
    buildCatalog();
  }
}

function initApp(){
  if (initApp.done) return;
  initApp.done = true;

  document.querySelectorAll('.modal-wrap').forEach(m => {
    m.addEventListener('click', e => { if (e.target === m) m.classList.remove('open'); });
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') document.querySelectorAll('.modal-wrap.open').forEach(m => m.classList.remove('open'));
  });

  if (cart.length) updateBadges();
  if (getCurrentUser()) updateUserUI();
  initCatalogLazy();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
