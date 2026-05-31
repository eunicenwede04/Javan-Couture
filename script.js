let currentSlide = 0;
  const slides = document.querySelectorAll('.hero-slide');
  const dots   = document.querySelectorAll('.hero-dot');
  function goSlide(n){ slides[currentSlide].classList.remove('active'); dots[currentSlide].classList.remove('active'); currentSlide=n; slides[currentSlide].classList.add('active'); dots[currentSlide].classList.add('active'); }
  setInterval(()=>goSlide((currentSlide+1)%slides.length), 4800);

  let cartItems=[], cartCount=0;
  document.getElementById('cart-btn').addEventListener('click',function(e){ e.preventDefault(); openCart(); });
  function openCart(){ document.getElementById('cart-overlay').classList.add('open'); document.getElementById('cart-drawer').classList.add('open'); document.body.style.overflow='hidden'; }
  function closeCart(){ document.getElementById('cart-overlay').classList.remove('open'); document.getElementById('cart-drawer').classList.remove('open'); document.body.style.overflow=''; }
  function addToCart(name){ cartCount++; cartItems.push(name); document.getElementById('cart-count').textContent=cartCount; renderCart(); showToast('Added to bag — '+name); }
  function renderCart(){
    const body=document.getElementById('cart-body');
    if(!cartItems.length){ body.innerHTML='<p style="font-family:var(--serif);font-size:19px;font-style:italic;color:var(--grey)">Your bag is empty</p>'; return; }
    const counts={};
    cartItems.forEach(i=>counts[i]=(counts[i]||0)+1);
    body.innerHTML='<div style="flex:1;overflow-y:auto;">'+Object.entries(counts).map(([name,qty])=>`<div style="display:flex;justify-content:space-between;align-items:center;padding:16px 0;border-bottom:1px solid var(--grey-lt);"><div><p style="font-family:var(--serif);font-size:16px;color:var(--deep);margin-bottom:4px;">${name}</p><p style="font-size:11px;color:var(--grey);">Qty: ${qty}</p></div></div>`).join('')+'</div><div style="padding-top:24px;"><button class="btn-primary" style="width:100%;text-align:center;display:block;">Proceed to Checkout</button></div>';
  }
  function showToast(msg){ const t=document.getElementById('toast'); t.textContent=msg; t.classList.add('show'); setTimeout(()=>t.classList.remove('show'),2800); }
  function openLightbox(src,caption){ document.getElementById('lightbox-img').src=src; document.getElementById('lightbox-caption').textContent=caption; document.getElementById('lightbox').classList.add('open'); document.body.style.overflow='hidden'; }
  function closeLightbox(){ document.getElementById('lightbox').classList.remove('open'); document.body.style.overflow=''; }
  document.addEventListener('keydown',e=>{ if(e.key==='Escape'){ closeLightbox(); closeCart(); } });
  const reveals=document.querySelectorAll('.reveal');
  const obs=new IntersectionObserver((entries)=>{ entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('visible'); obs.unobserve(e.target); } }); },{threshold:0.1});
  reveals.forEach(r=>obs.observe(r));