// ═══════════════════ DATABASE ═══════════════════
const DB = [
  {id:10,emoji:'📱',name:'Apple iPhone 15 Pro Max 256GB',price:22999000,orig:24999000,cat:'Elektronik',badge:'new',rating:4.9,sold:1200,desc:'Smartphone flagship dengan chip A17 Pro. Kamera 48MP periskop 5x zoom, Layar Super Retina XDR 6.7".'},
  {id:11,emoji:'💻',name:'MacBook Air M2 Chip 8GB/256GB',price:17599000,orig:19999000,cat:'Elektronik',badge:'hot',rating:4.9,sold:2100,desc:'Laptop tertipis Apple, chip M2, baterai 18 jam, Liquid Retina 13.6", fanless.'},
  {id:12,emoji:'🎧',name:'Sony WH-1000XM5 Noise Cancelling',price:4899000,orig:5999000,cat:'Elektronik',badge:'sale',rating:4.8,sold:3400,desc:'Headphone ANC terbaik. 30 jam baterai, audio LDAC lossless.'},
  {id:26,emoji:'📺',name:'Samsung QLED Smart TV 55" 4K UHD',price:7500000,orig:8900000,cat:'Elektronik',badge:'sale',rating:4.8,sold:1800,desc:'TV 4K QLED, 100% Color Volume, Dolby Atmos, 120Hz.'},
  {id:13,emoji:'⌚',name:'Garmin Forerunner 265 Smartwatch GPS',price:7999000,orig:8599000,cat:'Elektronik',badge:'new',rating:4.7,sold:890,desc:'AMOLED, GPS multi-band, health monitoring 24/7.'},
  {id:14,emoji:'📸',name:'Sony Alpha A7 IV Mirrorless 33MP',price:32999000,orig:34999000,cat:'Elektronik',badge:'pro',rating:4.9,sold:420,desc:'Full-frame BSI 33MP, video 4K 60fps, Eye-AF generasi terbaru.'},
  {id:15,emoji:'🎮',name:'PlayStation 5 Console Disc Edition',price:8499000,orig:9500000,cat:'Elektronik',badge:'hot',rating:4.9,sold:8900,desc:'SSD NVMe ultra-cepat, DualSense haptic, 4K 120fps.'},
  {id:21,emoji:'🧴',name:'Skintific 5X Ceramide Barrier Moisture Gel',price:139000,orig:169000,cat:'Kecantikan',badge:'best',rating:4.9,sold:45200,desc:'Pelembap gel 5 ceramide, memperkuat skin barrier.'},
  {id:22,emoji:'💄',name:'Wardah Exclusive Matte Lip Cream',price:65000,orig:89000,cat:'Kecantikan',badge:'sale',rating:4.8,sold:89100,desc:'Lip cream tahan 8 jam, 30+ pilihan warna.'},
  {id:23,emoji:'✨',name:'Somethinc Niacinamide + Sabi Beet Serum',price:115000,orig:145000,cat:'Kecantikan',badge:'hot',rating:4.7,sold:32100,desc:'Niacinamide 10% + Tranexamic Acid, brightening.'},
  {id:24,emoji:'🌞',name:'Azarine Hydrasoothe Sunscreen Gel SPF45',price:65000,orig:75000,cat:'Kecantikan',badge:'new',rating:4.9,sold:98000,desc:'Sunscreen gel, no whitecast, PA++++.'},
  {id:25,emoji:'🌿',name:'The Body Shop Tea Tree Oil 10ml',price:189000,orig:219000,cat:'Kecantikan',badge:'sale',rating:4.8,sold:12500,desc:'Minyak esensial murni 100%, ampuh untuk jerawat.'},
  {id:30,emoji:'💋',name:'Dior Addict Lip Glow Color Reviver Balm',price:620000,orig:680000,cat:'Kecantikan',badge:'premium',rating:4.9,sold:3200,desc:'Warna menyesuaikan pH bibir, melembapkan 24 jam.'},
  {id:16,emoji:'👟',name:"Nike Air Force 1 '07 Original White",price:1549000,orig:1799000,cat:'Fashion',badge:'hot',rating:4.8,sold:15000,desc:'Sneaker legendaris upper kulit asli, sol Air-Sole.'},
  {id:17,emoji:'👗',name:'ZARA Midi Dress Floral Summer Edition',price:599000,orig:899000,cat:'Fashion',badge:'sale',rating:4.7,sold:4300,desc:'Bahan rayon ringan, potongan A-line flattering.'},
  {id:18,emoji:'👜',name:'Coach Tabby Shoulder Bag 26 Leather',price:4500000,orig:6500000,cat:'Fashion',badge:'premium',rating:4.9,sold:1200,desc:'Kulit glove-tanned asli, tali adjustable.'},
  {id:19,emoji:'👔',name:'Kemeja Flannel Premium Kotak Lengan Panjang',price:250000,orig:350000,cat:'Fashion',badge:'sale',rating:4.6,sold:12500,desc:'Cotton 100% tebal, hangat, cocok musim hujan.'},
  {id:20,emoji:'🕶️',name:'Ray-Ban Aviator Classic Polarized Gold',price:2400000,orig:2800000,cat:'Fashion',badge:'hot',rating:4.8,sold:3100,desc:'Lensa polarized G-15 anti-silau, UV400.'},
  {id:27,emoji:'👟',name:'Adidas Ultraboost 22 Running Shoes',price:2800000,orig:3300000,cat:'Fashion',badge:'pro',rating:4.9,sold:5200,desc:'Boost+ energy return, Primeknit breathable.'},
  {id:1,emoji:'🎹',name:'Yamaha P-45 Digital Piano 88-Keys GHS',price:7500000,orig:8200000,cat:'Hobi & Musik',badge:'best',rating:4.9,sold:1450,desc:'88 tuts Graded Hammer, 10 voices, 64-note polyphony.'},
  {id:2,emoji:'🎸',name:'Yamaha F310 Acoustic Guitar Natural',price:1850000,orig:2100000,cat:'Hobi & Musik',badge:'hot',rating:4.8,sold:3200,desc:'Spruce top, nato back & sides, tone rich.'},
  {id:3,emoji:'🎛️',name:'Korg nanoKEY2 MIDI Controller USB',price:790000,orig:950000,cat:'Hobi & Musik',badge:'sale',rating:4.7,sold:850,desc:'25 tuts MIDI, USB bus-powered, velocity sensitive.'},
  {id:4,emoji:'📕',name:'Buku Panduan Teori Musik & Chord Keyboard',price:85000,orig:120000,cat:'Hobi & Musik',badge:'new',rating:4.9,sold:4200,desc:'Teori dasar, notasi balok, chord keyboard lengkap.'},
  {id:28,emoji:'🧸',name:'Mainan Edukasi Balok Susun 100pcs Premium',price:120000,orig:180000,cat:'Hobi & Musik',badge:'kids',rating:4.7,sold:8400,desc:'Edukatif anak 2-8 tahun, melatih motorik halus.'},
  {id:5,emoji:'🐟',name:'Royal Canin Indoor Adult Cat Food 2kg',price:125000,orig:150000,cat:'Hewan Peliharaan',badge:'promo',rating:4.9,sold:15800,desc:'Formula kucing indoor, kurangi bau, jaga berat badan.'},
  {id:6,emoji:'🎒',name:'Tas Ransel Kucing Astronot Transparan',price:185000,orig:250000,cat:'Hewan Peliharaan',badge:'hot',rating:4.8,sold:7300,desc:'Kubah transparan 180°, ventilasi optimal, hingga 5kg.'},
  {id:7,emoji:'🐈',name:'Cat Tree Tower Premium Bertingkat 150cm',price:450000,orig:600000,cat:'Hewan Peliharaan',badge:'best',rating:4.7,sold:2100,desc:'5 level, sisal alami, hammock, gantungan mainan.'},
  {id:8,emoji:'💊',name:'Viterna Plus Vitamin & Suplemen Kucing',price:95000,orig:125000,cat:'Hewan Peliharaan',badge:'kesehatan',rating:4.9,sold:5400,desc:'Vitamin A,B,C,D,E, tingkatkan imunitas & kilap bulu.'},
  {id:29,emoji:'🐾',name:'Pasir Kucing Bentonite Wangi Kopi 10L',price:45000,orig:60000,cat:'Hewan Peliharaan',badge:'hot',rating:4.8,sold:22000,desc:'Gumpal kuat, wangi kopi, debu minimal, tahan 4 minggu.'},
  {id:9,emoji:'🏡',name:'Tanah & Bangunan SHM 380m² (Padang)',price:1500000000,orig:1650000000,cat:'Properti',badge:'investasi',rating:5.0,sold:2,desc:'Tunggul Hitam, Padang. 1 rumah induk + 2 kontrakan + kos 4 pintu. Passive income ±Rp8jt/bulan.'},
];

// ═══════════════════ STATE ═══════════════════
let cart = JSON.parse(localStorage.getItem('sn_cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('sn_wish')) || [];
let orders = JSON.parse(localStorage.getItem('sn_orders')) || [];
let currentUser = localStorage.getItem('sn_user') || null;
let activeCat = 'Semua';
let activeProducts = [...DB];
let displayCount = 0;
const PER_PAGE = 12;
let selectedPay = 'whatsapp';
let currentOrder = null; // holds latest completed order

const WHATSAPP_NO = '6285129787175';

// ═══════════════════ UTILS ═══════════════════
const fmt = n => 'Rp' + n.toLocaleString('id-ID');
const disc = (p,o) => Math.round((1-p/o)*100);
const totalCart = () => cart.reduce((s,i) => s + i.price * i.qty, 0);
const totalItems = () => cart.reduce((s,i) => s + i.qty, 0);
const nowStr = () => new Date().toLocaleString('id-ID',{day:'2-digit',month:'long',year:'numeric',hour:'2-digit',minute:'2-digit'});
const genOrderId = () => 'SN-' + Date.now().toString(36).toUpperCase() + '-' + Math.floor(Math.random()*9000+1000);

function toast(msg, type='success', dur=3500) {
  const icons = {success:'✅',error:'❌',info:'ℹ️',warn:'⚠️'};
  const wrap = document.getElementById('toast-wrap');
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.innerHTML = `<span class="toast-icon">${icons[type]||'✅'}</span><span class="toast-msg">${msg}</span><button class="toast-close" onclick="this.parentElement.remove()">✕</button>`;
  wrap.appendChild(el);
  setTimeout(() => { el.style.transition='.3s'; el.style.opacity='0'; el.style.transform='translateX(110%)'; setTimeout(()=>el.remove(),320); }, dur);
}

// ═══════════════════ THEME ═══════════════════
if (localStorage.getItem('sn_theme') === 'dark') { document.body.classList.add('dark'); document.getElementById('themeIcon').textContent='☀️'; }
function toggleTheme() {
  document.body.classList.toggle('dark');
  const dark = document.body.classList.contains('dark');
  localStorage.setItem('sn_theme', dark?'dark':'light');
  document.getElementById('themeIcon').textContent = dark?'☀️':'🌙';
}

// ═══════════════════ COUNTDOWN ═══════════════════
function initCountdown() {
  let key='sn_flash_end'; let end=parseInt(localStorage.getItem(key))||0;
  if (!end||end<Date.now()) { end=Date.now()+6*3600000; localStorage.setItem(key,end); }
  function tick() {
    const diff=end-Date.now(); if(diff<=0){localStorage.removeItem(key);initCountdown();return;}
    const h=Math.floor(diff/3600000),m=Math.floor((diff%3600000)/60000),s=Math.floor((diff%60000)/1000);
    document.getElementById('cdH').textContent=String(h).padStart(2,'0');
    document.getElementById('cdM').textContent=String(m).padStart(2,'0');
    document.getElementById('cdS').textContent=String(s).padStart(2,'0');
  }
  tick(); setInterval(tick,1000);
}
initCountdown();

// ═══════════════════ FILTER & SEARCH ═══════════════════
function setCategory(cat,el) {
  activeCat=cat; document.querySelectorAll('.cat-link').forEach(e=>e.classList.remove('active')); if(el)el.classList.add('active');
  document.getElementById('searchInput').value=''; applyFilters();
}
function handleSearch(e) { if(e.key==='Enter') doSearch(); }
function doSearch() { applyFilters(); document.querySelector('.content').scrollIntoView({behavior:'smooth',block:'start'}); }
function applyFilters() {
  const q=document.getElementById('searchInput').value.toLowerCase().trim();
  const minP=parseInt(document.getElementById('minPrice').value)||0;
  const maxP=parseInt(document.getElementById('maxPrice').value)||Infinity;
  const rating=parseFloat(document.querySelector('input[name="ratingFilter"]:checked').value);
  const sort=document.getElementById('sortSelect').value;
  let filtered=DB.filter(p=>{
    return (activeCat==='Semua'||p.cat===activeCat)&&(!q||p.name.toLowerCase().includes(q)||p.cat.toLowerCase().includes(q))&&p.price>=minP&&p.price<=maxP&&p.rating>=rating;
  });
  if(sort==='termurah') filtered.sort((a,b)=>a.price-b.price);
  else if(sort==='termahal') filtered.sort((a,b)=>b.price-a.price);
  else if(sort==='terbaru') filtered.sort((a,b)=>b.id-a.id);
  else if(sort==='rating') filtered.sort((a,b)=>b.rating-a.rating);
  else filtered.sort((a,b)=>b.sold-a.sold);
  activeProducts=filtered; displayCount=0;
  let title=activeCat==='Semua'?'✨ Semua Produk':`📦 ${activeCat}`;
  if(q) title=`🔍 Hasil: "${q}"`;
  document.getElementById('gridTitle').textContent=title;
  document.getElementById('gridCount').textContent=`${filtered.length} produk ditemukan`;
  document.getElementById('productGrid').innerHTML='';
  loadMore();
}
function loadMore() {
  const grid=document.getElementById('productGrid');
  const slice=activeProducts.slice(displayCount,displayCount+PER_PAGE);
  if(activeProducts.length===0){
    grid.innerHTML=`<div class="empty-state"><div class="es-icon">🔍</div><h3>Tidak Ditemukan</h3><p>Coba kata kunci lain.</p></div>`;
    document.getElementById('loadMoreWrap').style.display='none'; return;
  }
  slice.forEach(p=>{
    const isWish=wishlist.includes(p.id);
    const d=disc(p.price,p.orig);
    const div=document.createElement('div'); div.className='p-card';
    div.innerHTML=`
      <div class="p-card-img">${p.emoji}
        <span class="p-badge ${p.badge}">${p.badge.toUpperCase()}</span>
        <button class="p-wish ${isWish?'active':''}" onclick="event.stopPropagation();toggleWish(${p.id},this)">${isWish?'❤️':'🤍'}</button>
      </div>
      <div class="p-body">
        <div class="p-cat">${p.cat}</div>
        <div class="p-name">${p.name}</div>
        <div class="p-price">${fmt(p.price)}</div>
        <div class="p-orig">${fmt(p.orig)}</div>
        <div class="p-disc">Hemat ${d}%</div>
        <div class="p-stats"><span>⭐ ${p.rating}</span><span>Terjual ${p.sold>=1000?(p.sold/1000).toFixed(1)+'rb':p.sold}</span></div>
        <button class="btn-add" onclick="event.stopPropagation();addToCart(${p.id})">+ Keranjang</button>
      </div>`;
    div.addEventListener('click',()=>openQV(p.id));
    grid.appendChild(div);
  });
  displayCount+=slice.length;
  document.getElementById('loadMoreWrap').style.display=displayCount<activeProducts.length?'block':'none';
}
function resetPage() {
  document.getElementById('searchInput').value=''; document.getElementById('minPrice').value=''; document.getElementById('maxPrice').value='';
  document.querySelector('input[name="ratingFilter"]').checked=true; activeCat='Semua';
  document.querySelectorAll('.cat-link').forEach((e,i)=>{ if(i===0)e.classList.add('active');else e.classList.remove('active'); }); applyFilters();
}
function resetFilters() {
  document.getElementById('minPrice').value=''; document.getElementById('maxPrice').value='';
  document.querySelector('input[name="ratingFilter"]').checked=true; document.getElementById('sortSelect').value='populer';
  applyFilters(); toast('Filter direset!','info');
}

// ═══════════════════ PANELS ═══════════════════
function openOverlay() { document.getElementById('overlay').classList.add('active'); }
function closeAll() {
  document.getElementById('overlay').classList.remove('active');
  ['cartPanel','wishPanel','orderPanel'].forEach(id=>document.getElementById(id).classList.remove('open'));
}
function openCart() { renderCart(); openOverlay(); document.getElementById('cartPanel').classList.add('open'); }
function openWishlist() { renderWishlist(); openOverlay(); document.getElementById('wishPanel').classList.add('open'); }
function openOrderHistory() { renderOrderHistory(); openOverlay(); document.getElementById('orderPanel').classList.add('open'); }

// ═══════════════════ CART ═══════════════════
function addToCart(id) {
  const p=DB.find(x=>x.id===id); if(!p) return;
  const exist=cart.find(x=>x.id===id); if(exist) exist.qty++; else cart.push({...p,qty:1});
  saveCart(); toast(`🛒 ${p.name.substring(0,30)}... ditambahkan!`);
}
function removeFromCart(id) { cart=cart.filter(x=>x.id!==id); saveCart(); renderCart(); }
function changeQty(id,delta) {
  const item=cart.find(x=>x.id===id); if(!item) return;
  item.qty+=delta; if(item.qty<1) cart=cart.filter(x=>x.id!==id);
  saveCart(); renderCart();
}
function saveCart() {
  localStorage.setItem('sn_cart',JSON.stringify(cart));
  document.getElementById('cartBadge').textContent=totalItems();
}
function renderCart() {
  const body=document.getElementById('cartBody'); const foot=document.getElementById('cartFoot');
  if(cart.length===0){
    body.innerHTML=`<div style="text-align:center;padding:60px 20px;color:var(--text-muted)"><div style="font-size:64px;margin-bottom:16px;">🛍️</div><div style="font-size:16px;font-weight:800;color:var(--text);">Keranjang Kosong</div><div style="font-size:13px;margin-top:8px;">Yuk mulai belanja!</div></div>`;
    foot.style.display='none'; return;
  }
  body.innerHTML=cart.map(i=>`
    <div class="cart-item">
      <div class="ci-img">${i.emoji}</div>
      <div class="ci-info">
        <div class="ci-name">${i.name}</div>
        <div class="ci-price">${fmt(i.price)} <span class="ci-qty">×${i.qty}</span></div>
        <div class="qty-ctrl">
          <button class="qty-btn" onclick="changeQty(${i.id},-1)">−</button>
          <span class="qty-num">${i.qty}</span>
          <button class="qty-btn" onclick="changeQty(${i.id},1)">+</button>
        </div>
      </div>
      <button class="btn-rm" onclick="removeFromCart(${i.id})">🗑</button>
    </div>`).join('');
  document.getElementById('cartTotalText').textContent=fmt(totalCart());
  foot.style.display='block';
}

// ═══════════════════ WISHLIST ═══════════════════
function toggleWish(id,btn) {
  if(!currentUser){toast('Silakan masuk akun terlebih dahulu!','warn');openModal('loginModal');return;}
  const idx=wishlist.indexOf(id);
  if(idx>-1){wishlist.splice(idx,1);if(btn){btn.textContent='🤍';btn.classList.remove('active');}toast('Dihapus dari wishlist','info');}
  else{wishlist.push(id);if(btn){btn.textContent='❤️';btn.classList.add('active');}toast('❤️ Disimpan ke wishlist!');}
  localStorage.setItem('sn_wish',JSON.stringify(wishlist));
  document.getElementById('wishBadge').textContent=wishlist.length;
}
function renderWishlist() {
  const body=document.getElementById('wishBody');
  if(wishlist.length===0){body.innerHTML=`<div style="text-align:center;padding:60px 20px;color:var(--text-muted)"><div style="font-size:64px;margin-bottom:16px;">💔</div><div style="font-size:16px;font-weight:800;color:var(--text);">Wishlist Kosong</div></div>`;return;}
  body.innerHTML=wishlist.map(id=>{
    const p=DB.find(x=>x.id===id); if(!p)return'';
    return `<div class="cart-item"><div class="wi-img">${p.emoji}</div><div class="ci-info"><div class="ci-name">${p.name}</div><div class="ci-price">${fmt(p.price)}</div><button class="btn-add" style="margin-top:10px;padding:8px;" onclick="addToCart(${p.id})">🛒 Tambah Keranjang</button></div><button class="btn-rm" onclick="toggleWish(${p.id});renderWishlist()">✕</button></div>`;
  }).join('');
}

// ═══════════════════ AUTH ═══════════════════
function openAuth() {
  closeAll();
  if(currentUser){
    document.getElementById('profName').textContent=`Halo, ${currentUser}! 👋`;
    document.getElementById('profCartCount').textContent=totalItems();
    document.getElementById('profWishCount').textContent=wishlist.length;
    document.getElementById('profOrderCount').textContent=orders.length;
    openModal('profileModal');
  } else openModal('loginModal');
}
function doLogin() {
  const name=document.getElementById('loginName').value.trim();
  const pass=document.getElementById('loginPass').value.trim();
  if(!name){toast('Nama tidak boleh kosong!','error');return;}
  if(!pass||pass.length<3){toast('Kata sandi minimal 3 karakter!','error');return;}
  currentUser=name; localStorage.setItem('sn_user',name);
  document.getElementById('userLabel').textContent=name.split(' ')[0];
  document.getElementById('loginName').value=''; document.getElementById('loginPass').value='';
  closeModal('loginModal'); toast(`🎉 Selamat datang, ${name}!`);
}
function doLogout() {
  currentUser=null; localStorage.removeItem('sn_user');
  document.getElementById('userLabel').textContent='Masuk';
  closeModal('profileModal'); toast('Anda telah keluar akun.','info');
}

// ═══════════════════ QUICK VIEW ═══════════════════
function openQV(id) {
  const p=DB.find(x=>x.id===id); if(!p) return;
  const isWish=wishlist.includes(p.id); const d=disc(p.price,p.orig);
  const reviews=[
    {user:'Ahmad F.',stars:'⭐⭐⭐⭐⭐',text:'Barang sampai aman & sesuai deskripsi. Sangat memuaskan!'},
    {user:'Siti R.',stars:'⭐⭐⭐⭐⭐',text:'Sudah 3x beli di sini, selalu puas. Highly recommended!'},
    {user:'Budi S.',stars:'⭐⭐⭐⭐',text:'Produk sesuai ekspektasi. Pengiriman 2 hari sampai.'},
  ];
  document.getElementById('qvContent').innerHTML=`
    <button class="modal-close" onclick="closeModal('qvModal')">✕</button>
    <div class="qv-img-wrap">${p.emoji}</div>
    <div style="display:flex;flex-direction:column;overflow-y:auto;max-height:80vh;padding-right:4px;">
      <div class="qv-cat">${p.cat}</div>
      <div class="qv-name">${p.name}</div>
      <div class="qv-pricing"><span class="qv-price">${fmt(p.price)}</span><div style="display:flex;flex-direction:column;gap:2px;"><span class="qv-orig">${fmt(p.orig)}</span><span class="qv-disc">Hemat ${d}%</span></div></div>
      <div class="qv-meta"><div>⭐ <strong>${p.rating}</strong> <span>Rating</span></div><div>📦 <strong>${p.sold>=1000?(p.sold/1000).toFixed(1)+'rb':p.sold}</strong> <span>Terjual</span></div></div>
      <div class="qv-desc">${p.desc}</div>
      <div class="reviews"><div class="review-title">💬 Ulasan Pembeli</div>${reviews.map(r=>`<div class="review-item"><div class="review-user">${r.user} <span style="color:#F59E0B">${r.stars}</span></div><div class="review-text">"${r.text}"</div></div>`).join('')}</div>
      <div class="qv-actions">
        <button class="btn-qv-cart" onclick="addToCart(${p.id});closeModal('qvModal')">🛒 Tambah ke Keranjang</button>
        <button class="btn-qv-wish ${isWish?'active':''}" onclick="toggleWish(${p.id},this)">${isWish?'❤️':'🤍'}</button>
      </div>
    </div>`;
  openModal('qvModal');
}

// ═══════════════════ CHECKOUT ═══════════════════
function openCheckout() {
  if(cart.length===0){toast('Keranjang masih kosong!','error');return;}
  if(!currentUser){toast('Harap masuk akun terlebih dahulu!','warn');openAuth();return;}
  closeAll();
  document.getElementById('ckName').value=currentUser;
  document.getElementById('ckPhone').value=''; document.getElementById('ckAddress').value='';
  document.getElementById('ckNote').value=''; renderCheckoutSummary(); openModal('checkoutModal');
}
function renderCheckoutSummary() {
  const subtotal=totalCart(); const fee=2500;
  document.getElementById('ckItems').innerHTML=cart.map(i=>`<div class="sum-item"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:60%;display:block;">${i.qty}× ${i.name}</span><span style="flex-shrink:0;font-weight:700;">${fmt(i.price*i.qty)}</span></div>`).join('');
  document.getElementById('ckSubtotal').textContent=fmt(subtotal);
  document.getElementById('ckTotal').textContent=fmt(subtotal+fee);
}
function selectPay(method,el) {
  selectedPay=method; document.querySelectorAll('.pay-opt').forEach(e=>e.classList.remove('selected')); el.classList.add('selected');
}
function processPayment() {
  const name=document.getElementById('ckName').value.trim();
  const phone=document.getElementById('ckPhone').value.trim();
  const address=document.getElementById('ckAddress').value.trim();
  const note=document.getElementById('ckNote').value.trim();
  if(!name){toast('Nama penerima harus diisi!','error');return;}
  if(!phone){toast('Nomor HP/WhatsApp harus diisi!','error');return;}
  if(!address){toast('Alamat harus diisi!','error');return;}
  const subtotal=totalCart(); const total=subtotal+2500;
  const payLabel = selectedPay==='whatsapp'?'Transfer Bank/E-Wallet':selectedPay==='qris'?'QRIS':'COD (Bayar di Tempat)';

  const order = {
    id: genOrderId(),
    date: nowStr(),
    name, phone, address, note,
    payMethod: payLabel,
    items: cart.map(i=>({...i})),
    subtotal, fee:2500, total,
    status:'Diproses 🔄'
  };

  if(selectedPay==='qris'){
    currentOrder = order;
    closeModal('checkoutModal');
    document.getElementById('qrisAmount').textContent=fmt(total);
    openModal('qrisModal');
  } else {
    finalizeOrder(order);
  }
}

function finalizeOrder(order) {
  orders.unshift(order);
  localStorage.setItem('sn_orders',JSON.stringify(orders));
  updateOrderBadge();

  cart=[];
  localStorage.setItem('sn_cart',JSON.stringify(cart));
  document.getElementById('cartBadge').textContent='0';

  currentOrder=order;
  closeModal('checkoutModal');
  closeModal('qrisModal');
  showSuccessModal(order);

  if(order.payMethod!=='QRIS'){
    const waMsg=buildWAMessage(order);
    setTimeout(()=>window.open(`https://wa.me/${WHATSAPP_NO}?text=${encodeURIComponent(waMsg)}`,'_blank'),800);
  }

  toast('🎉 Pesanan berhasil dibuat!','success',5000);
}

function confirmQRIS() {
  if(!currentOrder){closeModal('qrisModal');return;}
  const order=currentOrder;
  order.payMethod='QRIS';

  const waMsg=buildWAMessage(order);
  finalizeOrder(order);
  setTimeout(()=>window.open(`https://wa.me/${WHATSAPP_NO}?text=${encodeURIComponent(waMsg)}`,'_blank'),800);
}

function showSuccessModal(order) {
  document.getElementById('successSubtitle').textContent=`ID Pesanan: ${order.id}`;
  document.getElementById('orderInfoRows').innerHTML=`
    <div class="order-info-row"><span class="order-info-label">📋 ID Pesanan</span><span class="order-info-val">${order.id}</span></div>
    <div class="order-info-row"><span class="order-info-label">📅 Tanggal</span><span class="order-info-val">${order.date}</span></div>
    <div class="order-info-row"><span class="order-info-label">👤 Penerima</span><span class="order-info-val">${order.name}</span></div>
    <div class="order-info-row"><span class="order-info-label">📱 No. HP</span><span class="order-info-val">${order.phone}</span></div>
    <div class="order-info-row"><span class="order-info-label">💳 Pembayaran</span><span class="order-info-val">${order.payMethod}</span></div>
    <div class="order-info-row"><span class="order-info-label">💰 Total Bayar</span><span class="order-info-val" style="color:var(--primary);font-size:16px;">${fmt(order.total)}</span></div>`;

  document.getElementById('receiptPreview').innerHTML=formatReceiptHTML(order);
  openModal('successModal');
}

// ═══════════════════ STRUK GENERATOR ═══════════════════
function buildReceiptText(order) {
  const SEP='─'.repeat(40);
  const SEP2='═'.repeat(40);
  const lines=[];
  lines.push(SEP2);
  lines.push('          SHOPNOW E-COMMERCE');
  lines.push('       www.shopnow.id | ShopNow');
  lines.push(SEP2);
  lines.push('             BUKTI PEMBELIAN');
  lines.push(SEP);
  lines.push(`ID Pesanan : ${order.id}`);
  lines.push(`Tanggal    : ${order.date}`);
  lines.push(`Kasir      : Sistem Otomatis`);
  lines.push(SEP);
  lines.push('DETAIL PRODUK:');
  lines.push(SEP);
  order.items.forEach((item,i)=>{
    const name=item.name.length>34?item.name.substring(0,31)+'...':item.name;
    lines.push(`${i+1}. ${name}`);
    lines.push(`   ${item.qty} pcs x ${fmt(item.price)}`);
    const right=fmt(item.price*item.qty);
    lines.push(`   ${'SUBTOTAL'.padEnd(28)}${right}`);
    if(i<order.items.length-1) lines.push('');
  });
  lines.push(SEP);
  lines.push(`${'Subtotal'.padEnd(32)}${fmt(order.subtotal)}`);
  lines.push(`${'Biaya Layanan'.padEnd(32)}${fmt(order.fee)}`);
  lines.push(`${'Ongkir'.padEnd(32)}GRATIS`);
  lines.push(SEP);
  lines.push(`${'TOTAL BAYAR'.padEnd(32)}${fmt(order.total)}`);
  lines.push(SEP);
  lines.push('DATA PENGIRIMAN:');
  lines.push(`Penerima   : ${order.name}`);
  lines.push(`HP/WA      : ${order.phone}`);
  lines.push(`Alamat     : ${order.address}`);
  if(order.note) lines.push(`Catatan    : ${order.note}`);
  lines.push(SEP);
  lines.push(`Metode Bayar: ${order.payMethod}`);
  lines.push(`Status      : ${order.status}`);
  lines.push(SEP2);
  lines.push('  Terima kasih telah berbelanja di');
  lines.push('          ShopNow! 🛍️');
  lines.push('  Simpan struk ini sebagai bukti');
  lines.push('         transaksi Anda.');
  lines.push(SEP2);
  return lines.join('\n');
}

function formatReceiptHTML(order) {
  const itemsHTML = order.items.map((item,i)=>`
    <div class="rp-row"><span>${i+1}. ${item.name.length>28?item.name.substring(0,25)+'...':item.name}</span></div>
    <div class="rp-row" style="padding-left:14px;color:#555;"><span>${item.qty} × ${fmt(item.price)}</span><span class="rp-bold">${fmt(item.price*item.qty)}</span></div>`).join('<hr class="rp-divider">');

  return `
    <div style="font-family:'Courier New',monospace; color:#1a1a1a;">
      <div class="rp-center rp-bold" style="font-size:16px;letter-spacing:1px;color:#EE4D2D;">SHOPNOW</div>
      <div class="rp-center" style="font-size:11px;color:#666;">www.shopnow.id</div>
      <div class="rp-center" style="font-size:11px;color:#666;">Bukti Pembelian Digital</div>
      <hr class="rp-divider">
      <div class="rp-row"><span>No. Pesanan</span><span class="rp-bold" style="color:#EE4D2D;">${order.id}</span></div>
      <div class="rp-row"><span>Tanggal</span><span>${order.date}</span></div>
      <hr class="rp-divider">
      <div class="rp-bold" style="margin-bottom:6px;">PRODUK:</div>
      ${itemsHTML}
      <hr class="rp-divider">
      <div class="rp-row"><span>Subtotal</span><span>${fmt(order.subtotal)}</span></div>
      <div class="rp-row"><span>Biaya Layanan</span><span>${fmt(order.fee)}</span></div>
      <div class="rp-row"><span>Ongkir</span><span style="color:green;">GRATIS</span></div>
      <hr class="rp-divider">
      <div class="rp-row rp-bold" style="font-size:14px;"><span>TOTAL BAYAR</span><span style="color:#EE4D2D;">${fmt(order.total)}</span></div>
      <hr class="rp-divider">
      <div class="rp-bold" style="margin-bottom:6px;">PENGIRIMAN:</div>
      <div class="rp-row"><span>Penerima</span><span>${order.name}</span></div>
      <div class="rp-row"><span>HP/WA</span><span>${order.phone}</span></div>
      <div style="font-size:11px;color:#555;">Alamat: ${order.address}</div>
      ${order.note?`<div style="font-size:11px;color:#555;">Catatan: ${order.note}</div>`:''}
      <hr class="rp-divider">
      <div class="rp-row"><span>Metode Bayar</span><span>${order.payMethod}</span></div>
      <div class="rp-row"><span>Status</span><span style="color:green;">${order.status}</span></div>
      <hr class="rp-divider">
      <div class="rp-center" style="font-size:11px;color:#888;">Terima kasih telah berbelanja!</div>
      <div class="rp-center" style="font-size:11px;color:#888;">Simpan struk ini sebagai bukti transaksi.</div>
    </div>`;
}

// ═══════════════════ DOWNLOAD STRUK ═══════════════════
function downloadReceiptTXT() {
  if(!currentOrder){toast('Tidak ada data pesanan!','error');return;}
  const text=buildReceiptText(currentOrder);
  const blob=new Blob([text],{type:'text/plain;charset=utf-8'});
  const url=URL.createObjectURL(blob);
  const a=document.createElement('a');
  a.href=url; a.download=`Struk_${currentOrder.id}.txt`; a.click();
  URL.revokeObjectURL(url);
  toast('📄 Struk .TXT berhasil didownload!','success');
}

function downloadReceiptHTML() {
  if(!currentOrder){toast('Tidak ada data pesanan!','error');return;}
  const order=currentOrder;
  const html=`<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Struk ShopNow — ${order.id}</title>
<style>
  *{margin:0;padding:0;box-sizing:border-box;}
  body{font-family:'Courier New',monospace;background:#f0f0f0;display:flex;justify-content:center;align-items:flex-start;min-height:100vh;padding:30px 16px;}
  .struk{background:#fff;width:100%;max-width:400px;padding:28px 24px;box-shadow:0 4px 24px rgba(0,0,0,.12);border-radius:4px;position:relative;}
  .struk::before,.struk::after{content:'';display:block;height:12px;background:repeating-linear-gradient(90deg,#fff 0,#fff 10px,#f0f0f0 10px,#f0f0f0 20px);margin:0 -24px;}
  .struk::before{margin-bottom:20px;}.struk::after{margin-top:20px;}
  .logo{text-align:center;margin-bottom:4px;font-size:22px;font-weight:900;letter-spacing:3px;color:#EE4D2D;}
  .sub{text-align:center;font-size:11px;color:#888;margin-bottom:2px;}
  .title{text-align:center;font-size:13px;font-weight:700;margin:10px 0;letter-spacing:1px;border-top:1px dashed #ccc;border-bottom:1px dashed #ccc;padding:6px 0;}
  .row{display:flex;justify-content:space-between;font-size:12.5px;padding:4px 0;color:#333;}
  .row.total-row{font-weight:900;font-size:15px;color:#EE4D2D;border-top:1px dashed #ccc;border-bottom:1px dashed #ccc;padding:8px 0;margin:4px 0;}
  .section{font-size:12px;font-weight:700;margin:12px 0 6px;text-transform:uppercase;letter-spacing:.5px;color:#555;}
  .divider{border:none;border-top:1px dashed #ccc;margin:8px 0;}
  .item-name{font-size:12px;padding:3px 0;color:#222;}
  .item-sub{font-size:11.5px;color:#666;padding:1px 0 4px 12px;display:flex;justify-content:space-between;}
  .addr{font-size:11.5px;color:#555;line-height:1.7;padding:3px 0;}
  .footer{text-align:center;font-size:11px;color:#aaa;margin-top:18px;line-height:1.8;}
  .badge{display:inline-block;background:#EE4D2D;color:#fff;padding:2px 10px;border-radius:20px;font-size:10px;font-weight:700;letter-spacing:.5px;margin-bottom:6px;}
  @media print{body{background:#fff;padding:0;}struk{box-shadow:none;}}
</style>
</head>
<body>
<div class="struk">
  <div class="badge">SHOPNOW</div>
  <div class="logo">ShopNow</div>
  <div class="sub">www.shopnow.id</div>
  <div class="title">✦ BUKTI PEMBELIAN DIGITAL ✦</div>
  <div class="row"><span>ID Pesanan</span><span style="color:#EE4D2D;font-weight:700;">${order.id}</span></div>
  <div class="row"><span>Tanggal</span><span>${order.date}</span></div>
  <div class="row"><span>Status</span><span style="color:#00B14F;font-weight:700;">${order.status}</span></div>
  <hr class="divider">
  <div class="section">🛍️ Detail Produk</div>
  ${order.items.map((item,i)=>`
    <div class="item-name">${i+1}. ${item.name}</div>
    <div class="item-sub"><span>${item.qty} pcs × ${fmt(item.price)}</span><span style="font-weight:700;">${fmt(item.price*item.qty)}</span></div>`).join('')}
  <hr class="divider">
  <div class="row"><span>Subtotal</span><span>${fmt(order.subtotal)}</span></div>
  <div class="row"><span>Biaya Layanan</span><span>${fmt(order.fee)}</span></div>
  <div class="row"><span>Ongkos Kirim</span><span style="color:#00B14F;font-weight:700;">GRATIS</span></div>
  <div class="row total-row"><span>TOTAL BAYAR</span><span>${fmt(order.total)}</span></div>
  <div class="section">📦 Data Pengiriman</div>
  <div class="row"><span>Penerima</span><span>${order.name}</span></div>
  <div class="row"><span>No. HP/WA</span><span>${order.phone}</span></div>
  <div class="addr">Alamat: ${order.address}</div>
  ${order.note?`<div class="addr">Catatan: ${order.note}</div>`:''}
  <hr class="divider">
  <div class="row"><span>Metode Pembayaran</span><span style="font-weight:700;">${order.payMethod}</span></div>
  <div class="footer">
    ——————————————————<br>
    Terima kasih telah berbelanja di ShopNow! 🛍️<br>
    Simpan struk ini sebagai bukti transaksi sah.<br>
    Hubungi kami jika ada pertanyaan.<br>
    WhatsApp: +62 851-2978-7175<br>
    ——————————————————
  </div>
</div>
</body>
</html>`;
  const blob=new Blob([html],{type:'text/html;charset=utf-8'});
  const url=URL.createObjectURL(blob);
  const a=document.createElement('a');
  a.href=url; a.download=`Struk_${order.id}.html`; a.click();
  URL.revokeObjectURL(url);
  toast('🌐 Struk .HTML berhasil didownload!','success');
}

// FUNGSI BARU: DOWNLOAD PDF MAKSIMAL KEREN
function downloadReceiptPDF() {
  if(!currentOrder){toast('Tidak ada data pesanan!','error');return;}
  const order = currentOrder;
  
  // Membuat elemen temporary untuk dikonversi jadi PDF
  const element = document.createElement('div');
  element.innerHTML = formatReceiptHTML(order);
  
  // Styling sedikit agar PDF-nya rapi
  element.style.padding = '30px';
  element.style.background = '#ffffff';
  element.style.color = '#000000';
  element.style.width = '400px'; 
  element.style.border = '1px solid #ddd';

  // Opsi html2pdf
  const opt = {
    margin:       0.3,
    filename:     `Struk_ShopNow_${order.id}.pdf`,
    image:        { type: 'jpeg', quality: 0.98 },
    html2canvas:  { scale: 2, useCORS: true },
    jsPDF:        { unit: 'in', format: [4.5, 8], orientation: 'portrait' } 
  };

  toast('⏳ Sedang memproses PDF...','info');
  html2pdf().set(opt).from(element).save().then(() => {
    toast('📄 Struk .PDF berhasil didownload!','success');
  }).catch(err => {
    console.error(err);
    toast('❌ Gagal membuat PDF','error');
  });
}

function shareReceiptWA() {
  if(!currentOrder){toast('Tidak ada data pesanan!','error');return;}
  const order=currentOrder;
  const msg=buildWAMessage(order);
  window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`,'_blank');
  toast('📱 Membuka WhatsApp...','info');
}

function buildWAMessage(order) {
  const lines=[
    `*🛍️ STRUK BELANJA SHOPNOW*`,
    `━━━━━━━━━━━━━━━━━━━━━`,
    ``,
    `📋 *ID Pesanan:* ${order.id}`,
    `📅 *Tanggal:* ${order.date}`,
    ``,
    `*DETAIL PRODUK:*`,
    `━━━━━━━━━━━━━━━━━━━━━`,
  ];
  order.items.forEach((item,i)=>{
    lines.push(`*${i+1}. ${item.name}*`);
    lines.push(`   ${item.qty} × ${fmt(item.price)} = ${fmt(item.price*item.qty)}`);
  });
  lines.push(`━━━━━━━━━━━━━━━━━━━━━`);
  lines.push(`Subtotal: ${fmt(order.subtotal)}`);
  lines.push(`Biaya Layanan: ${fmt(order.fee)}`);
  lines.push(`Ongkir: GRATIS`);
  lines.push(`*TOTAL BAYAR: ${fmt(order.total)}*`);
  lines.push(`━━━━━━━━━━━━━━━━━━━━━`);
  lines.push(`*📦 DATA PENGIRIMAN:*`);
  lines.push(`Penerima: ${order.name}`);
  lines.push(`HP/WA: ${order.phone}`);
  lines.push(`Alamat: ${order.address}`);
  if(order.note) lines.push(`Catatan: ${order.note}`);
  lines.push(`━━━━━━━━━━━━━━━━━━━━━`);
  lines.push(`💳 Metode: ${order.payMethod}`);
  lines.push(`Status: ${order.status}`);
  lines.push(``);
  lines.push(`Terima kasih berbelanja di ShopNow! 🙏`);
  return lines.join('\n');
}

// ═══════════════════ ORDER HISTORY ═══════════════════
function updateOrderBadge() {
  document.getElementById('orderBadge').textContent=orders.length;
}
function renderOrderHistory() {
  const body=document.getElementById('orderBody');
  if(orders.length===0){
    body.innerHTML=`<div style="text-align:center;padding:60px 20px;color:var(--text-muted)"><div style="font-size:64px;margin-bottom:16px;">📋</div><div style="font-size:16px;font-weight:800;color:var(--text);">Belum Ada Pesanan</div><div style="font-size:13px;margin-top:8px;">Mulai belanja dan struk akan tersimpan di sini!</div></div>`;
    return;
  }
  body.innerHTML=orders.map((order,idx)=>`
    <div class="oh-item">
      <div class="oh-header">
        <span class="oh-id">${order.id}</span>
        <span class="oh-date">${order.date}</span>
      </div>
      <div class="oh-items">${order.items.map(i=>`${i.emoji} ${i.name.substring(0,24)}${i.name.length>24?'...':''} ×${i.qty}`).join('<br>')}</div>
      <div class="oh-total">${fmt(order.total)} <span style="font-size:12px;font-weight:600;color:var(--text-muted);">· ${order.payMethod}</span></div>
      <div style="font-size:12px;color:var(--success);font-weight:700;margin-top:4px;">${order.status}</div>
      <div class="oh-actions" style="flex-wrap: wrap;">
        <button class="btn-oh dl" style="background:#E11D48;" onclick="downloadOrderPDF(${idx})">📄 PDF</button>
        <button class="btn-oh dl" onclick="downloadOrderTXT(${idx})">⬇️ TXT</button>
        <button class="btn-oh dl" style="background:var(--info);" onclick="downloadOrderHTML(${idx})">🌐 HTML</button>
        <button class="btn-oh wa" onclick="shareOrderWA(${idx})">📱 WA</button>
      </div>
    </div>`).join('');
}

function downloadOrderTXT(idx) {
  const order=orders[idx]; if(!order) return;
  const text=buildReceiptText(order);
  const blob=new Blob([text],{type:'text/plain;charset=utf-8'});
  const url=URL.createObjectURL(blob); const a=document.createElement('a');
  a.href=url; a.download=`Struk_${order.id}.txt`; a.click(); URL.revokeObjectURL(url);
  toast('📄 Struk TXT didownload!','success');
}
function downloadOrderHTML(idx) {
  currentOrder=orders[idx]; downloadReceiptHTML();
}
function downloadOrderPDF(idx) {
  currentOrder=orders[idx]; downloadReceiptPDF();
}
function shareOrderWA(idx) {
  const order=orders[idx]; if(!order) return;
  window.open(`https://wa.me/${WHATSAPP_NO}?text=${encodeURIComponent(buildWAMessage(order))}`,'_blank');
}

// ═══════════════════ MODAL HELPERS ═══════════════════
function openModal(id) { document.getElementById(id).classList.add('active'); }
function closeModal(id) { document.getElementById(id).classList.remove('active'); }
document.querySelectorAll('.modal').forEach(m=>m.addEventListener('click',e=>{if(e.target===m)closeModal(m.id);}));

// ═══════════════════ INIT ═══════════════════
function init() {
  if(currentUser) document.getElementById('userLabel').textContent=currentUser.split(' ')[0];
  document.getElementById('cartBadge').textContent=totalItems();
  document.getElementById('wishBadge').textContent=wishlist.length;
  updateOrderBadge();
  applyFilters();
}
init();