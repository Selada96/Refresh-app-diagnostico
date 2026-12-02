/* Stand de los deseos · animaciones e interacción */
(()=>{
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* chispas */
const bg=document.querySelector('.bg');
if(!reduce)for(let i=0;i<22;i++){const s=document.createElement('i');s.className='spark';const z=2+Math.random()*4;s.style.cssText=`left:${Math.random()*100}%;width:${z}px;height:${z}px;--dx:${(Math.random()-.5)*140}px;animation-duration:${10+Math.random()*14}s;animation-delay:-${Math.random()*20}s`;bg.appendChild(s)}

/* brillo que sigue al cursor */
document.addEventListener('pointermove',e=>{const g=e.target.closest&&e.target.closest('.card');if(!g)return;const r=g.getBoundingClientRect();g.style.setProperty('--mx',(e.clientX-r.left)+'px');g.style.setProperty('--my',(e.clientY-r.top)+'px')});

/* aparición al hacer scroll */
const rio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rio.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
document.querySelectorAll('.rv,.timeline').forEach(el=>rio.observe(el));

/* progreso + nav */
const bar=document.querySelector('.progress'),nav=document.querySelector('nav'),hero=document.querySelector('.hero');
let tick=false;
function onScroll(){const h=document.documentElement;const p=h.scrollTop/(h.scrollHeight-h.clientHeight||1);bar.style.transform=`scaleX(${p})`;nav.classList.toggle('solid',scrollY>hero.offsetHeight-80);tick=false}
addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(onScroll)}},{passive:true});onScroll();

const ind=nav.querySelector('.ind'),links=[...nav.querySelectorAll('a')],secs=links.map(l=>document.querySelector(l.getAttribute('href')));
let cur=links[0];
function setA(a){cur=a;links.forEach(l=>l.classList.toggle('on',l===a));ind.style.width=a.offsetWidth+'px';ind.style.transform=`translateX(${a.offsetLeft}px)`;nav.scrollTo({left:a.offsetLeft-nav.clientWidth/2+a.offsetWidth/2,behavior:reduce?'auto':'smooth'})}
const nio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)setA(links[secs.indexOf(e.target)])}),{rootMargin:'-45% 0px -50% 0px'});
secs.forEach(s=>nio.observe(s));
document.fonts&&document.fonts.ready.then(()=>setA(cur));addEventListener('resize',()=>setA(cur));setA(cur);

/* demo interactiva */
const Q=[
 {a:'Publicidad y rentabilidad',q:'¿Sabes qué anuncios generan pedidos entregados y cobrados, y cuánto ganas realmente por producto?',s:'ROAX',n:'Tu marca necesita entender qué anuncios generan ventas rentables.',b:'ROAX conecta la pauta con los resultados de tu operación para ayudarte a tomar mejores decisiones de inversión.'},
 {a:'WhatsApp y ventas',q:'¿Tienes automatizada la atención por WhatsApp para responder, confirmar pedidos y recuperar carritos?',s:'Chatea Pro',n:'Tu atención por WhatsApp aún depende de procesos manuales.',b:'Chatea Pro automatiza respuestas, confirmación de pedidos y recuperación de carritos.'},
 {a:'Logística y devoluciones',q:'¿Tienes un proceso para gestionar paquetes con novedades antes de que sean devueltos?',s:'Fénix Ventures',n:'Tus paquetes con novedades necesitan seguimiento antes de volver.',b:'Fénix Ventures ayuda a gestionar novedades para evitar devoluciones.'},
 {a:'Pagos',q:'¿Tus clientes pueden pagar por medios anticipados de forma segura?',s:'Confío Pagos / DropiPay*',n:'Tus clientes necesitan opciones de pago anticipado.',b:'Solución de pagos sugerida; asignación pendiente de validar con producto.'},
 {a:'Auditoría de fletes',q:'¿Auditas automáticamente tus guías y fletes para detectar sobrecostos?',s:'ATOM',n:'Tus guías y fletes podrían tener cobros que no estás viendo.',b:'ATOM audita guías y fletes para detectar sobrecostos o cobros indebidos.'},
 {a:'Liquidez',q:'¿Tienes liquidez para mantener o aumentar tu pauta sin frenar tus anuncios?',s:'DropiPay*',n:'Tu inversión en pauta necesita liquidez para no detenerse.',b:'Solución sugerida para sostener la pauta; beneficio pendiente de validar.'}
];
const body=document.getElementById('d-body'),cnt=document.getElementById('d-count'),fill=document.getElementById('d-fill');
let i=-1,ans=[];
function render(){
 body.innerHTML='';const w=document.createElement('div');w.className='d-anim';w.style.cssText='flex:1;display:flex;flex-direction:column;min-height:0';
 if(i<0){cnt.textContent='';fill.style.width='0%';
  w.classList.add('d-start');w.innerHTML='<div class="emoji">✉️</div><h4>¿Qué deseas para tu marca en 2027?</h4><p>Responde 6 preguntas rápidas y Dropi Claus te dirá qué regalos necesita tu marca.</p><button class="mb" id="d-go" style="max-width:220px">EMPEZAR MI CARTA</button>';
  body.appendChild(w);w.querySelector('#d-go').onclick=()=>{i=0;ans=[];render()};return}
 if(i<Q.length){const x=Q[i];cnt.textContent=`${i+1}/${Q.length}`;fill.style.width=(i/Q.length*100)+'%';
  w.classList.add('d-q');w.innerHTML=`<span class="area">${x.a}</span><h4>${x.q}</h4><p class="hint">Responde con sinceridad, nadie más lo verá.</p><div class="d-btns"><button class="d-btn yes" data-v="1">Sí</button><button class="d-btn" data-v="0">No</button></div>`;
  body.appendChild(w);w.querySelectorAll('.d-btn').forEach(b=>b.onclick=()=>{ans[i]=b.dataset.v==='1';i++;render()});w.querySelector('.d-btn').focus({preventScroll:true});return}
 cnt.textContent='¡Listo!';fill.style.width='100%';
 const g=Q.filter((x,k)=>!ans[k]);
 w.classList.add('d-res');
 w.innerHTML=`<h4>${g.length?'¡Ya descubrimos tus deseos!':'¡Tu marca va muy bien!'}</h4><small>${g.length?'Estos son los regalos que pueden ayudar a tu marca a crecer':'Habla con el equipo de Marcas para llevarla al siguiente nivel'}</small><div class="d-list">${g.map((x,k)=>`<div class="rg" style="--d:${k*.09}s"><b>🎁 ${x.s}</b><span class="need">${x.n}</span><span>${x.b}</span></div>`).join('')}</div><button class="mb">COMPARTIR MI CARTA</button><button class="mb a">HABLAR CON EL EQUIPO DROPi</button><button class="restart">↺ Volver a empezar</button>`;
 body.appendChild(w);w.querySelector('.restart').onclick=()=>{i=-1;render()};
}
render();

/* checklist */
const chks=[...document.querySelectorAll('.check button')],cc=document.getElementById('chk-count'),cf=document.getElementById('chk-fill');
function upd(){const n=chks.filter(b=>b.getAttribute('aria-pressed')==='true').length;cc.textContent=`${n}/${chks.length} revisados`;cf.style.width=(n/chks.length*100)+'%'}
chks.forEach(b=>b.onclick=()=>{b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');upd()});upd();

/* copiar colores */
document.querySelectorAll('.sw button').forEach(b=>b.onclick=async()=>{let ok=false;try{await navigator.clipboard.writeText(b.dataset.hex);ok=true}catch(e){}b.dataset.msg=ok?'Copiado':b.dataset.hex;b.classList.add('copied');setTimeout(()=>b.classList.remove('copied'),1400)});
})();
