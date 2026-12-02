(function(){
const $=s=>document.querySelector(s);
const rand=(a,b)=>a+Math.random()*(b-a);
const pick=a=>a[Math.floor(Math.random()*a.length)];
const fmt=n=>Math.round(n).toLocaleString('pt-PT');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function pickW(w){const t=w.reduce((a,b)=>a+b,0);let r=Math.random()*t;for(let i=0;i<w.length;i++){r-=w[i];if(r<0)return i}return w.length-1}
const H=3600e3, DAY=24*H;

/* ---------- catálogo ---------- */
const RAR=[{n:'Comum',l:'C'},{n:'Incomum',l:'I'},{n:'Raro',l:'R'},{n:'Épico',l:'É'},{n:'Lendário',l:'L'},{n:'Mítico',l:'M'}];
const BOXES={malas:'Malas',rolex:'Rolex',ferrari:'Ferrari',tech:'Tech',sneakers:'Sneakers',joias:'Joias',motas:'Motas'};
// objetos: [nome, caixa, tipo, raridade, valor ◆, já abertos no início da demo (aprox.), cor 1, cor 2]
const CAT=[
['Mochila Eastpak Padded','malas','mochila',0,45,20000,'#2b2f3a','#6a7386'],
['Porta-moedas Michael Kors','malas','carteira',0,90,16000,'#7a4a2a','#d9a877'],
['Bolsa Longchamp Le Pliage','malas','bolsa',1,140,9000,'#1f5c4a','#7fc4a8'],
['Mala de cabine Samsonite','malas','mala',1,260,8000,'#2a6fdb','#a9c8ff'],
['Mochila Tumi Alpha','malas','mochila',2,600,4000,'#1b1b1b','#6a6a6a'],
['Mala Rimowa Original','malas','mala',2,1300,2500,'#9aa3ad','#eef1f5'],
['Bolsa Prada Re-Edition','malas','bolsa',3,1700,1500,'#151515','#8a8a8a'],
['Bolsa Gucci Marmont','malas','bolsa',3,2400,1200,'#141414','#c9a227'],
['Louis Vuitton Keepall 50','malas','saco',4,3100,400,'#5a3a1e','#c9a26b'],
['Bolsa Chanel Classic Flap','malas','bolsa',4,10000,250,'#0d0d0d','#e6d3a3'],
['Hermès Birkin 25','malas','bolsa',5,28000,50,'#e86a1c','#ffc08a'],
['Casio F-91W','rolex','relogio',0,20,30000,'#1b1b1b','#7a7a7a'],
['Casio G-Shock','rolex','relogio',0,110,18000,'#151515','#ff4d2e'],
['Swatch MoonSwatch','rolex','relogio',1,270,9000,'#1d1d3a','#9fb4ff'],
['Seiko 5 Sports','rolex','relogio',1,280,10000,'#1d3c78','#b9c4cf'],
['Tissot PRX','rolex','relogio',2,650,4000,'#c0c6cf','#2a6fdb'],
['Longines HydroConquest','rolex','relogio',2,1500,2600,'#0b3d91','#c0c6cf'],
['TAG Heuer Carrera','rolex','relogio',3,4200,900,'#3a3a3a','#d7dbe5'],
['Omega Speedmaster','rolex','relogio',3,7000,700,'#151515','#e8e8e8'],
['Rolex Datejust','rolex','relogio',4,9500,260,'#1f3c78','#e8d48a'],
['Rolex Submariner','rolex','relogio',4,12500,200,'#0f7a3d','#d7dbe5'],
['Rolex GMT-Master II "Pepsi"','rolex','relogio',4,22000,120,'#c4161c','#1d4fd8'],
['Rolex Daytona','rolex','relogio',5,38000,25,'#f0c64a','#fff2c4'],
['Porta-chaves Ferrari','ferrari','chaves',0,35,25000,'#d81e2c','#f5c542'],
['Boné Scuderia Ferrari','ferrari','bone',0,70,12000,'#d81e2c','#ff8a8a'],
['Sapatilhas Puma Ferrari','ferrari','sapatilha',0,120,9000,'#d81e2c','#ffd0d0'],
['Miniatura Ferrari F40 1:18','ferrari','carro',1,180,6000,'#d81e2c','#ff6b5a'],
['Óculos Ray-Ban Scuderia Ferrari','ferrari','oculos',1,220,5000,'#d81e2c','#f5c542'],
['Casaco Scuderia Ferrari','ferrari','casaco',1,320,3000,'#c4161c','#3a0d0d'],
['Capacete réplica F1','ferrari','capacete',2,1800,600,'#d81e2c','#f5c542'],
['Volante réplica F1','ferrari','volante',3,4500,300,'#222','#d81e2c'],
['Ferrari Roma','ferrari','carro',4,230000,30,'#d81e2c','#ff8a6e'],
['Ferrari 296 GTB','ferrari','carro',4,300000,22,'#f5c542','#d81e2c'],
['Ferrari SF90 Stradale','ferrari','carro',5,480000,5,'#f5c542','#ff8a2e'],
['Cabo USB-C','tech','cabo',0,15,40000,'#e8e8e8','#9aa0ad'],
['AirPods 4','tech','auriculares',1,150,9000,'#f2f2f2','#c9ced8'],
['Apple Watch SE','tech','relogio',1,280,7000,'#1b1b1b','#5fd0ff'],
['Nintendo Switch 2','tech','consola',2,470,4000,'#2ab0e6','#ff4d4d'],
['iPad Air','tech','tablet',2,700,3500,'#9fb4ff','#e8edff'],
['PlayStation 5 Pro','tech','consola',3,800,2200,'#f2f2f2','#1d3c78'],
['iPhone 17 Pro Max','tech','telemovel',3,1500,1800,'#ff8a3d','#ffd2b0'],
['MacBook Pro 16"','tech','portatil',4,3000,700,'#5a5f6a','#c9ced8'],
['Câmara Leica Q3','tech','camara',5,6500,140,'#1b1b1b','#c0c6cf'],
['Meias Nike','sneakers','meias',0,15,30000,'#f2f2f2','#3a3a3a'],
['Nike Air Force 1','sneakers','sapatilha',0,120,15000,'#ffffff','#c9ced8'],
['Adidas Samba','sneakers','sapatilha',0,110,14000,'#1b1b1b','#e8e8e8'],
['New Balance 550','sneakers','sapatilha',1,130,9000,'#ffffff','#2f8f5b'],
['Nike Dunk Low "Panda"','sneakers','sapatilha',1,180,7000,'#111111','#ffffff'],
['Yeezy Boost 350','sneakers','sapatilha',2,280,4000,'#b8ab94','#e8e0cf'],
['Air Jordan 4','sneakers','sapatilha',2,450,3000,'#ffffff','#c4161c'],
['Air Jordan 1 "Chicago"','sneakers','sapatilha',3,1800,900,'#c4161c','#ffffff'],
['Nike x Off-White "The Ten"','sneakers','sapatilha',4,3500,300,'#f2f2f2','#ff7a1a'],
['Nike Air Mag','sneakers','sapatilha',5,45000,20,'#c0c6cf','#5fd0ff'],
['Pulseira Pandora','joias','pulseira',0,80,20000,'#c0c6cf','#f2f2f2'],
['Brincos Swarovski','joias','brincos',0,120,15000,'#bfe9ff','#ffffff'],
['Colar Tous Bear','joias','colar',1,180,9000,'#e8c26a','#fff0c4'],
['Anel Return to Tiffany','joias','anel',1,350,6000,'#c0c6cf','#7fd6d0'],
['Colar Van Cleef & Arpels Alhambra','joias','colar',2,3500,1200,'#e8c26a','#c4161c'],
['Pulseira Cartier Love','joias','pulseira',3,7500,600,'#e8c26a','#fff0c4'],
['Anel de noivado Tiffany 1 quilate','joias','anel',4,18000,160,'#e8e8e8','#bfe9ff'],
['Brincos de diamantes Harry Winston','joias','brincos',4,40000,90,'#ffffff','#bfe9ff'],
['Colar Bulgari Serpenti','joias','colar',5,120000,15,'#e8c26a','#bfe9ff'],
['Luvas Alpinestars','motas','luvas',0,80,18000,'#1b1b1b','#c4161c'],
['Capacete AGV K1','motas','capacete',0,200,12000,'#1b1b1b','#f5c542'],
['Casaco de mota Dainese','motas','casaco',1,400,6000,'#1b1b1b','#c4161c'],
['Trotinete elétrica Xiaomi','motas','trotinete',1,450,6500,'#2b2f3a','#9aa0ad'],
['Vespa Primavera 125','motas','mota',2,5500,1500,'#7fd6d0','#e8fffb'],
['Honda CBR 650R','motas','mota',3,9500,700,'#c4161c','#ffffff'],
['BMW R 1300 GS','motas','mota',4,24000,200,'#1d4fd8','#ffffff'],
['Harley-Davidson Fat Boy','motas','mota',4,26000,180,'#1b1b1b','#c0c6cf'],
['Ducati Panigale V4 S','motas','mota',4,35000,120,'#d81e2c','#ffffff'],
['Ducati Superleggera V4','motas','mota',5,100000,10,'#c0c6cf','#d81e2c'],
].map((a,i)=>({id:i,name:a[0],box:a[1],type:a[2],r:a[3],base:a[4],sup:a[5],c:[a[6],a[7]]}));
const val=it=>CAT[it.id].base;
const nm=it=>CAT[it.id].name+(it.s?` #${it.s}`:'');
let uc=Date.now()%1e7;
const inst=(id,s)=>({u:'i'+(uc++).toString(36),id,s:s||0,t:Date.now()});
// novo exemplar: recebe o número a seguir ao último aberto (já abriram 200 → este é o #201)
function mint(id){S.minted[id]=(S.minted[id]||0)+1;return inst(id,S.minted[id])}
// exemplar que já existe (de outros jogadores)
const old=(id,m)=>{m=m||S.minted;return inst(id,1+Math.floor(Math.random()*Math.max(1,m[id]||1)))};

let gid=0;
/* ---------- imagens dos objetos (WebP em base64 -> blob URL) ---------- */
/* IMG vem de js/images.js */
for(const k in IMG){try{const b=atob(IMG[k]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);IMG[k]=URL.createObjectURL(new Blob([u],{type:'image/webp'}))}catch(e){IMG[k]='data:image/webp;base64,'+IMG[k]}}
function art(id){
  if(IMG[CAT[id].name])return `<img class="oimg" src="${IMG[CAT[id].name]}" alt="" draggable="false">`;
  const c=CAT[id],[a,b]=c.c,g='g'+(++gid),D='#16141a',F=`fill="url(#${g})" stroke="rgba(0,0,0,.45)" stroke-width="1.5"`,HL='stroke="rgba(255,255,255,.35)" stroke-width="2" fill="none"';
  const defs=`<defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>`;
  let s='';
  switch(c.type){
    case 'relogio':s=`<rect x="49" y="2" width="22" height="24" rx="4" fill="${D}"/><rect x="49" y="54" width="22" height="24" rx="4" fill="${D}"/><rect x="80" y="36" width="6" height="8" rx="1.5" ${F}/><circle cx="60" cy="40" r="23" ${F}/><circle cx="60" cy="40" r="17" fill="${D}"/><g stroke="${a}" stroke-width="1.6">${[0,30,60,90,120,150,180,210,240,270,300,330].map(d=>`<line x1="60" y1="25" x2="60" y2="${d%90?27.5:29.5}" transform="rotate(${d} 60 40)"/>`).join('')}</g><path d="M60 40 V29 M60 40 L68 44" stroke="#fff" stroke-width="2" stroke-linecap="round"/><circle cx="60" cy="40" r="1.8" fill="${b}"/>`;break;
    case 'carro':s=`<path d="M6 54 Q6 43 20 40 L40 31 Q50 26 66 27 L84 28 Q97 30 105 38 L112 42 Q117 47 114 54 Z" ${F}/><path d="M42 33 Q52 29 64 29.5 L80 30.5 L88 39 L36 39 Z" fill="${D}" opacity=".85"/><path d="M14 46 H108" ${HL}/><circle cx="30" cy="55" r="10" fill="${D}"/><circle cx="30" cy="55" r="4.5" fill="#9aa0ad"/><circle cx="92" cy="55" r="10" fill="${D}"/><circle cx="92" cy="55" r="4.5" fill="#9aa0ad"/>`;break;
    case 'mala':s=`<path d="M50 20 V11 H70 V20" stroke="${D}" stroke-width="4" fill="none"/><rect x="34" y="19" width="52" height="52" rx="7" ${F}/>${[46,60,74].map(x=>`<path d="M${x} 24 V66" stroke="rgba(0,0,0,.28)" stroke-width="2"/>`).join('')}<circle cx="42" cy="74" r="4" fill="${D}"/><circle cx="78" cy="74" r="4" fill="${D}"/>`;break;
    case 'bolsa':s=`<path d="M42 34 Q42 10 60 10 Q78 10 78 34" stroke="${D}" stroke-width="5" fill="none"/><path d="M24 34 H96 L90 70 Q89 75 84 75 H36 Q31 75 30 70 Z" ${F}/><path d="M28 42 H92" ${HL}/><rect x="54" y="38" width="12" height="9" rx="2" fill="#f5c542"/>`;break;
    case 'carteira':s=`<rect x="26" y="22" width="68" height="42" rx="7" ${F}/><path d="M26 34 H94" stroke="rgba(0,0,0,.3)" stroke-width="2"/><path d="M30 24 H90" ${HL}/><rect x="54" y="30" width="12" height="9" rx="2" fill="#f5c542"/>`;break;
    case 'saco':s=`<path d="M40 28 Q60 4 80 28" stroke="${D}" stroke-width="5" fill="none"/><path d="M14 40 Q14 28 28 28 H92 Q106 28 106 40 V64 Q106 72 98 72 H22 Q14 72 14 64 Z" ${F}/><path d="M20 38 H100" ${HL}/><path d="M60 28 V72" stroke="rgba(0,0,0,.3)" stroke-width="2"/><rect x="24" y="44" width="8" height="18" rx="2" fill="${D}" opacity=".6"/><rect x="88" y="44" width="8" height="18" rx="2" fill="${D}" opacity=".6"/>`;break;
    case 'mochila':s=`<path d="M50 16 Q50 6 60 6 Q70 6 70 16" stroke="${D}" stroke-width="4" fill="none"/><rect x="36" y="14" width="48" height="62" rx="15" ${F}/><rect x="43" y="46" width="34" height="24" rx="7" fill="rgba(0,0,0,.28)"/><path d="M46 52 H74" ${HL}/>`;break;
    case 'bone':s=`<path d="M58 52 Q92 46 114 56 Q98 64 58 58 Z" fill="${D}"/><path d="M26 54 Q26 20 60 20 Q94 20 94 54 Z" ${F}/><path d="M60 20 V54 M42 24 Q38 38 40 54" stroke="rgba(0,0,0,.25)" stroke-width="2" fill="none"/><circle cx="60" cy="20" r="3.5" fill="${D}"/>`;break;
    case 'chaves':s=`<circle cx="36" cy="28" r="14" stroke="#c9ced8" stroke-width="4" fill="none"/><path d="M47 35 L60 41" stroke="#c9ced8" stroke-width="4"/><path d="M58 34 H96 V58 Q96 72 77 78 Q58 72 58 58 Z" ${F}/><path d="M68 46 L77 60 L86 46" stroke="${D}" stroke-width="4" fill="none" stroke-linejoin="round"/>`;break;
    case 'casaco':s=`<path d="M42 12 L52 8 Q60 16 68 8 L78 12 L104 30 L96 46 L86 40 V76 H34 V40 L24 46 L16 30 Z" ${F}/><path d="M60 16 V76" stroke="${D}" stroke-width="2.5"/><path d="M38 44 H82" ${HL}/>`;break;
    case 'oculos':s=`<path d="M8 34 L22 32 M112 34 L98 32" stroke="${D}" stroke-width="4"/><ellipse cx="40" cy="42" rx="19" ry="14" fill="${D}" stroke="url(#${g})" stroke-width="4"/><ellipse cx="80" cy="42" rx="19" ry="14" fill="${D}" stroke="url(#${g})" stroke-width="4"/><path d="M57 38 Q60 33 63 38" stroke="url(#${g})" stroke-width="4" fill="none"/><path d="M30 36 Q36 31 44 33" ${HL}/>`;break;
    case 'volante':s=`<path d="M18 30 Q18 18 32 18 H88 Q102 18 102 30 V52 Q102 62 90 62 H74 L67 52 H53 L46 62 H30 Q18 62 18 52 Z" ${F}/><rect x="44" y="25" width="32" height="16" rx="2" fill="${D}"/><circle cx="32" cy="34" r="4" fill="#f5c542"/><circle cx="88" cy="34" r="4" fill="#5fd0ff"/><circle cx="32" cy="48" r="3" fill="#fff"/><circle cx="88" cy="48" r="3" fill="#fff"/>`;break;
    case 'cabo':s=`<path d="M18 62 Q40 10 60 40 T102 20" stroke="url(#${g})" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="8" y="58" width="14" height="10" rx="3" fill="${D}"/><rect x="98" y="12" width="14" height="10" rx="3" fill="${D}"/>`;break;
    case 'auriculares':s=`<rect x="38" y="34" width="44" height="38" rx="16" ${F}/><path d="M38 50 H82" stroke="rgba(0,0,0,.25)" stroke-width="2"/><circle cx="46" cy="18" r="8" ${F}/><rect x="44" y="20" width="5" height="16" rx="2.5" ${F}/><circle cx="74" cy="18" r="8" ${F}/><rect x="71" y="20" width="5" height="16" rx="2.5" ${F}/>`;break;
    case 'consola':s=`<rect x="8" y="20" width="20" height="44" rx="10" fill="${a}" stroke="rgba(0,0,0,.4)"/><rect x="92" y="20" width="20" height="44" rx="10" fill="${b}" stroke="rgba(0,0,0,.4)"/><rect x="28" y="20" width="64" height="44" rx="3" fill="${D}" stroke="rgba(255,255,255,.2)"/><rect x="33" y="25" width="54" height="34" rx="2" fill="#2a2a38"/><circle cx="18" cy="34" r="3" fill="${D}"/><circle cx="102" cy="48" r="3" fill="${D}"/>`;break;
    case 'tablet':s=`<rect x="26" y="8" width="68" height="64" rx="8" ${F}/><rect x="31" y="13" width="58" height="54" rx="4" fill="${D}"/><path d="M36 20 L56 20" ${HL}/>`;break;
    case 'telemovel':s=`<rect x="42" y="4" width="36" height="72" rx="8" ${F}/><rect x="45" y="8" width="30" height="64" rx="5" fill="${D}"/><rect x="54" y="11" width="12" height="4" rx="2" fill="#000"/><path d="M49 22 V40" ${HL}/>`;break;
    case 'portatil':s=`<rect x="24" y="8" width="72" height="48" rx="4" ${F}/><rect x="28" y="12" width="64" height="40" rx="2" fill="${D}"/><path d="M10 58 H110 L104 68 H16 Z" ${F}/><path d="M50 62 H70" stroke="rgba(0,0,0,.35)" stroke-width="2"/>`;break;
    case 'camara':s=`<rect x="28" y="14" width="22" height="12" rx="3" ${F}/><rect x="14" y="22" width="92" height="48" rx="8" ${F}/><circle cx="66" cy="46" r="18" fill="${D}" stroke="rgba(255,255,255,.25)" stroke-width="2"/><circle cx="66" cy="46" r="10" fill="#2a2a38" stroke="${b}" stroke-width="2"/><circle cx="62" cy="42" r="3" fill="rgba(255,255,255,.5)"/><circle cx="94" cy="30" r="3" fill="#d81e2c"/>`;break;
    case 'sapatilha':s=`<path d="M8 58 H112 Q112 68 104 68 H16 Q8 68 8 58Z" fill="#f2eee8" stroke="rgba(0,0,0,.35)"/><path d="M10 58 Q10 40 26 37 L46 28 Q56 40 72 41 Q94 42 108 50 Q113 54 112 58 Z" ${F}/><path d="M46 32 L56 44 M52 30 L62 42 M58 30 L68 41" stroke="${D}" stroke-width="2.5"/><path d="M24 48 Q50 54 90 52" stroke="${b}" stroke-width="3" fill="none"/>`;break;
    case 'meias':s=`<path d="M48 6 H72 V46 Q72 56 63 61 L44 72 Q33 77 29 68 Q25 59 36 53 L48 46 Z" ${F}/><rect x="48" y="6" width="24" height="10" fill="${b}"/><path d="M48 20 H72" stroke="${b}" stroke-width="3"/>`;break;
    case 'pulseira':s=`<ellipse cx="60" cy="40" rx="38" ry="22" fill="none" stroke="url(#${g})" stroke-width="9"/><ellipse cx="60" cy="40" rx="38" ry="22" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="2"/>${[30,60,90].map(x=>`<circle cx="${x}" cy="${x===60?62:56}" r="4" fill="#bfe9ff" stroke="#fff"/>`).join('')}`;break;
    case 'brincos':s=[38,82].map(x=>`<path d="M${x} 8 Q${x+8} 8 ${x+6} 18 L${x} 26" stroke="#e8c26a" stroke-width="2.5" fill="none"/><path d="M${x} 28 L${x+12} 44 L${x} 70 L${x-12} 44 Z" ${F}/><path d="M${x} 28 L${x} 70 M${x-12} 44 H${x+12}" stroke="rgba(255,255,255,.5)" stroke-width="1"/>`).join('');break;
    case 'colar':s=`<path d="M22 8 Q60 80 98 8" stroke="url(#${g})" stroke-width="3.5" fill="none"/><path d="M60 46 L72 58 L60 74 L48 58 Z" ${F}/><path d="M48 58 H72 M60 46 V74" stroke="rgba(255,255,255,.5)" stroke-width="1"/>`;break;
    case 'anel':s=`<circle cx="60" cy="52" r="20" fill="none" stroke="url(#${g})" stroke-width="7"/><path d="M48 30 L54 20 H66 L72 30 L60 42 Z" fill="#dff6ff" stroke="#fff" stroke-width="1.5"/><path d="M48 30 H72 M60 20 V42" stroke="rgba(120,180,220,.6)" stroke-width="1"/>`;break;
    case 'luvas':s=`<g transform="rotate(-10 60 44)">${[34,45,56,67].map((x,i)=>`<rect x="${x}" y="${[12,8,9,14][i]}" width="9" height="${[30,32,31,28][i]}" rx="4.5" ${F}/>`).join('')}<rect x="33" y="32" width="44" height="32" rx="9" ${F}/><rect x="74" y="36" width="10" height="24" rx="5" transform="rotate(-35 79 48)" ${F}/><rect x="31" y="60" width="48" height="11" rx="3" fill="${D}"/></g>`;break;
    case 'trotinete':s=`<path d="M86 60 L78 12" stroke="url(#${g})" stroke-width="5" stroke-linecap="round"/><path d="M68 12 H90" stroke="${D}" stroke-width="5" stroke-linecap="round"/><rect x="22" y="56" width="68" height="7" rx="3.5" ${F}/><circle cx="28" cy="67" r="8" fill="${D}"/><circle cx="90" cy="67" r="8" fill="${D}"/><circle cx="28" cy="67" r="3" fill="#9aa0ad"/><circle cx="90" cy="67" r="3" fill="#9aa0ad"/>`;break;
    case 'mota':s=`<circle cx="26" cy="56" r="15" fill="${D}"/><circle cx="26" cy="56" r="7" fill="#9aa0ad"/><circle cx="94" cy="56" r="15" fill="${D}"/><circle cx="94" cy="56" r="7" fill="#9aa0ad"/><path d="M26 56 L48 34 H74 L86 44 L94 56 L68 52 L52 44 Z" ${F}/><path d="M50 30 Q60 22 74 28 L72 36 H50 Z" ${F}/><path d="M80 30 L90 22 M86 18 H96" stroke="${D}" stroke-width="4" stroke-linecap="round"/><path d="M54 32 H70" ${HL}/>`;break;
    default:s=`<path d="M22 58 Q20 16 62 14 Q100 14 102 50 L102 64 H40 Q28 64 22 58 Z" ${F}/><path d="M56 32 H100 Q103 42 100 50 H60 Q53 42 56 32Z" fill="${D}" opacity=".9"/><path d="M30 44 Q34 26 52 22" ${HL}/>`;
  }
  return `<svg viewBox="0 0 120 80" aria-hidden="true">${defs}${s}</svg>`;
}
function card(it,tag='div',attrs=''){
  const c=CAT[it.id],tot=S.minted[it.id]||0,ser=it.s?`#${it.s}/${Math.max(tot,it.s)}`:`${fmt(tot)} abertos`;
  return `<${tag} class="card r${c.r}" ${attrs}><div class="card-h"><b>${esc(c.name)}</b><span class="rb" title="${RAR[c.r].n}">${RAR[c.r].l}</span></div><div class="card-art">${art(it.id)}<span class="fl">${ser}</span></div><div class="card-sub">Caixa ${BOXES[c.box]}</div><div class="card-f"><span>${RAR[c.r].n}</span><span>◆ ${fmt(c.base)}</span></div></${tag}>`;
}
function caseArt(cs){
  const g='c'+(++gid),a=cs.col;
  return `<svg viewBox="0 0 120 78" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="#121015"/></linearGradient></defs><rect x="12" y="28" width="96" height="44" rx="7" fill="url(#${g})" stroke="rgba(255,255,255,.12)"/><rect x="7" y="18" width="106" height="15" rx="5" fill="${a}"/><rect x="52" y="27" width="16" height="15" rx="3" fill="#0e0d10"/><circle cx="60" cy="34" r="2.5" fill="${a}"/><text x="60" y="62" text-anchor="middle" font-family="Bricolage Grotesque,Arial Black,sans-serif" font-weight="800" font-size="10" letter-spacing="1" fill="rgba(255,255,255,.8)">${esc(cs.label)}</text></svg>`;
}

/* ---------- estado ---------- */
const sellers=()=>{const u=(typeof S!=='undefined'&&S&&S.users?S.users:[]).filter(x=>!x.ban).map(x=>x.n);return u.length?u:['ff15']};
const BCOL=['#ff8a6e','#f5c542','#7cf7ff','#a98bff','#4cc38a','#ff6fb5','#6fd3ff','#e6c79a','#b9c4cf','#ffb36b','#8be38b','#ff9e9e'];
const colOf=n=>{let h=0;for(const ch of n)h=(h*31+ch.charCodeAt(0))>>>0;return BCOL[h%BCOL.length]};
function newListing(seller,m){
  const r=pickW([0,14,34,32,16,4]),c=pick(CAT.filter(x=>x.r===r)),it=old(c.id,m),v=c.base,auc=Math.random()<.4;
  return {id:'L'+(uc++).toString(36),it,seller:seller||pick(sellers()),type:auc?'leilao':'fixo',price:Math.max(1,Math.round(v*(auc?rand(.5,.8):rand(.85,1.35)))),ends:Date.now()+(auc?rand(45,900):rand(900,5400))*1e3,bids:auc?Math.floor(rand(0,6)):0,top:null};
}
function DEF(){
  const minted={};CAT.forEach(c=>minted[c.id]=Math.max(1,Math.floor(c.sup*rand(.3,.7))));
  return {
  itemCfg:{},role:'guest',acct:null,bal:0,inv:[],tx:[],wag:0,won:0,opened:0,best:null,lastDaily:0,streak:0,lastFree:0,notifs:[],room:'pt',minted,
  cases:[
    {id:'diaria',name:'Caixa Diária',label:'DIÁRIA',box:null,price:0,odds:[72,22,5,.9,.09,.01],col:'#f5c542',free:true},
    {id:'malas',name:'Caixa Malas',label:'MALAS',box:'malas',price:750,odds:[55,25,10,6,3.5,.5],col:'#b07a3c'},
    {id:'rolex',name:'Caixa Rolex',label:'ROLEX',box:'rolex',price:1050,odds:[50,28,14,6,1.7,.3],col:'#0f7a3d'},
    {id:'ferrari',name:'Caixa Ferrari',label:'FERRARI',box:'ferrari',price:3600,odds:[60,25,10,4,.9,.1],col:'#d81e2c'},
    {id:'tech',name:'Caixa Tech',label:'TECH',box:'tech',price:300,odds:[55,25,12,6,1.7,.3],col:'#3a7bd5'},
    {id:'sneakers',name:'Caixa Sneakers',label:'SNEAKERS',box:'sneakers',price:480,odds:[55,25,12,6,1.7,.3],col:'#2bb673'},
    {id:'joias',name:'Caixa Joias',label:'JOIAS',box:'joias',price:1100,odds:[60,28,8,3,.9,.1],col:'#9b7bff'},
    {id:'motas',name:'Caixa Motas',label:'MOTAS',box:'motas',price:1200,odds:[62,28,7,2.3,.6,.1],col:'#ff8a00'}
  ],
  games:{roleta:{on:true,max:50000},coinflip:{on:true,max:50000}},
  cfg:{fee:5,sell:90,daily:[100,150,200,300,400,600,1000],welcome:1000},
  vip:[{n:'Bronze',min:0,mult:1,disc:0},{n:'Prata',min:10000,mult:1.1,disc:1},{n:'Ouro',min:50000,mult:1.25,disc:2},{n:'Platina',min:150000,mult:1.5,disc:3},{n:'Diamante',min:500000,mult:2,disc:5}],
  users:[],
  listings:Array.from({length:22},()=>newListing(null,minted)),
  ext:[old(3,minted),old(13,minted),old(36,minted)]
  };
}
let S;const KEY='ff15-demo-v5';
const BASE=CAT.map(c=>c.base);
function applyItemCfg(){CAT.forEach((c,i)=>{const o=S.itemCfg&&S.itemCfg[i];c.base=o?o.v:BASE[i]})}
function load(){try{const r=localStorage.getItem(KEY);if(r){S=Object.assign(DEF(),JSON.parse(r));return}}catch(e){}S=DEF()}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
load();applyItemCfg();

const UI={mrange:30,mview:0,confirmRecycle:false,cf:{q:'',r:-1,box:'',own:'tenho',sort:'rar'},route:'inicio',cs:'diaria',game:'roleta',mtab:'comprar',f:{q:'',r:-1,type:'',sort:'fim',min:'',max:'',notmine:false},atab:'cofres',txf:'',more:false,bell:false,slide:0,spinning:false,fast:false,rlBet:null,bet:10,cfSide:'ff',cfRot:0,rlHist:[3,0,12,9,5,14,1,8,6,11],confirmReset:false};
const ROUTES=['inicio','cofres','colecao','jogos','market','ranking','vip','perfil','carteira','faq','admin'];
try{const h=location.hash.slice(1);if(ROUTES.includes(h))UI.route=h}catch(e){}

const logged=()=>S.role!=='guest';
const vipOf=w=>{let v=S.vip[0];for(const l of S.vip)if(w>=l.min)v=l;return v};
const nextVip=w=>S.vip.find(l=>l.min>w);
const VIPC=['#c98a5a','#c9ced8','#f5c542','#7cf7ff','#b37bff'];
const vipColor=w=>VIPC[S.vip.indexOf(vipOf(w))]||VIPC[0];
const dailyReady=()=>Date.now()-S.lastDaily>=DAY;
const freeReady=()=>Date.now()-S.lastFree>=DAY;
function cd(ms){ms=Math.max(0,ms);const s=Math.floor(ms/1e3),h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return h?`${h}h ${String(m).padStart(2,'0')}m`:`${m}m ${String(x).padStart(2,'0')}s`}
function ago(t){const s=(Date.now()-t)/1e3;return s<45?'agora mesmo':s<3600?`há ${Math.round(s/60)} min`:`há ${Math.round(s/3600)} h`}
function tx(tipo,desc,amt){S.bal=Math.round((S.bal+amt)*100)/100;S.tx.unshift({t:Date.now(),tipo,desc,amt,bal:S.bal});S.tx.length=Math.min(S.tx.length,250);save();hdr()}
function notify(txt){S.notifs.unshift({t:Date.now(),txt,read:false});S.notifs.length=Math.min(S.notifs.length,30);save();hdr()}
function toast(m,bad){const d=document.createElement('div');d.className='toast'+(bad?' bad':'');d.textContent=m;$('#toasts').appendChild(d);setTimeout(()=>d.remove(),3200)}
function need(){if(!logged()){openAuth('reg');return false}return true}

/* ---------- ícones ---------- */
const I={
  bell:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15z"/><path d="M10 20a2 2 0 0 0 4 0"/></svg>',
  menu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/></svg>',
  box:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="8" width="18" height="12" rx="2"/><path d="M2 8h20V5H2zM10 12h4"/></svg>',
  dice:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="9" cy="9" r="1.3" fill="currentColor"/><circle cx="15" cy="15" r="1.3" fill="currentColor"/><circle cx="15" cy="9" r="1.3" fill="currentColor"/><circle cx="9" cy="15" r="1.3" fill="currentColor"/></svg>',
  shop:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 9l1.5-5h13L20 9M4 9h16v11H4zM4 9a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0"/></svg>',
  cards:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="8" y="3" width="12" height="17" rx="2"/><path d="M5 6.5 4 7l3 13 6-1.5"/></svg>',
  chat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 5h16v11H9l-5 4z"/></svg>'
};

/* ---------- header ---------- */
function hdr(){
  document.body.classList.toggle('guest',!logged());
  const r=UI.route,inMore=['vip','perfil','carteira','faq','admin'].includes(r);
  $('#nav').innerHTML=[['inicio','Início'],['cofres','Caixas'],['colecao','Coleção'],['market','Market'],['jogos','Jogos']].map(([k,n])=>`<button class="${r===k?'on':''}" data-act="go:${k}">${n}</button>`).join('')+
   `<button class="gold ${r==='ranking'?'on':''}" data-act="go:ranking">★ Ranking</button><div class="more"><button class="${inMore?'on':''}" data-act="more">Mais ▾</button>${UI.more?moreMenu():''}</div>`;
  let h='';
  if(!logged()){
    h=`<button class="btn ghost hide-m" data-act="auth:login">Entrar</button><button class="btn acc" data-act="auth:reg">Criar conta</button>`;
  }else{
    const dr=dailyReady(),unread=S.notifs.filter(n=>!n.read).length;
    h=`<div class="pillbox"><button class="daily" data-act="go:inicio" title="Recompensa diária"><span class="bar-ico ${dr?'':'dim'}"></span><span data-daily>${dr?'pronto':cd(DAY-(Date.now()-S.lastDaily))}</span></button><button data-act="go:carteira" title="Saldo"><span class="dia">◇</span><span>${fmt(S.bal)}</span></button></div>
    <div style="position:relative"><button class="round" data-act="bell" aria-label="Notificações">${I.bell}${unread?`<span class="badge">${unread}</span>`:''}</button>${UI.bell?bellMenu():''}</div>
    <button class="ava" data-act="go:perfil" style="--vipc:${vipColor(S.wag)}" aria-label="Perfil">${esc((S.acct?.name||'J')[0].toUpperCase())}</button>`;
  }
  h+=`<button class="round menu-btn" data-act="more" aria-label="Menu">${I.menu}</button>`;
  $('#hdr').innerHTML=h;
  document.querySelectorAll('[data-bal]').forEach(el=>el.textContent=fmt(S.bal));
  if(UI.more&&window.innerWidth<=1100){$('#hdr').insertAdjacentHTML('beforeend',`<div style="position:absolute;right:max(16px,env(safe-area-inset-right,0px));top:66px">${moreMenu(true)}</div>`)}
  $('#bnav').innerHTML=[['inicio','Início',I.home],['cofres','Caixas',I.box],['colecao','Coleção',I.cards],['jogos','Jogos',I.dice],['market','Market',I.shop]].map(([k,n,ic])=>`<button class="${r===k&&!document.body.classList.contains('chat-open')?'on':''}" data-act="go:${k}">${ic}${n}</button>`).join('')+`<button class="${document.body.classList.contains('chat-open')?'on':''}" data-act="chat:t">${I.chat}Chat</button>`;
}
function moreMenu(all){
  const it=(all?[['inicio','Início'],['cofres','Caixas'],['colecao','Coleção'],['jogos','Jogos'],['market','Market'],['ranking','Ranking']]:[]).concat([['vip','Sistema VIP'],['perfil','Perfil e inventário'],['carteira','Carteira e transações'],['faq','FAQ e suporte']]);
  if(S.role==='admin')it.push(['admin','Backoffice (Admin)']);
  if(all&&!logged())it.push(['auth','Entrar']);
  if(logged())it.push(['logout','Terminar sessão']);
  return `<div class="drop" style="${all?'position:static;min-width:230px':''}">${it.map(([k,n])=>`<button data-act="${k==='auth'?'auth:login':k==='logout'?'logout':'go:'+k}">${n}</button>`).join('')}</div>`;
}
function bellMenu(){
  const n=S.notifs.slice(0,8);
  return `<div class="notif">${n.length?n.map(x=>`<div>${esc(x.txt)}<small>${ago(x.t)}</small></div>`).join(''):'<div class="mut">Sem notificações.</div>'}</div>`;
}

/* ---------- páginas ---------- */
const P={};
P.inicio=()=>{
  const s=UI.slide;
  const fanItems=[inst(idOf('Hermès Birkin 25'),31),inst(idOf('Ferrari SF90 Stradale'),2),inst(idOf('Rolex Daytona'),7)];
  const slide0=`<div class="hero-in"><div><div class="eyebrow">Caixa diária · grátis</div><h1>Caixa Diária</h1><p>Uma caixa grátis a cada 24 horas, com objetos de todas as caixas. Cada objeto que abres leva o número seguinte: se já saíram 200, o teu é o #201.</p><div class="ctas"><button class="btn gold lg" data-act="free">Abrir a caixa diária</button><button class="btn ghost lg" data-act="case:diaria">Ver conteúdo</button></div></div><div class="fan">${fanItems.map(i=>card(i)).join('')}</div></div>`;
  const slide1=`<div class="hero-in"><div><div class="eyebrow" style="color:var(--acc)">Roleta · verde paga x14</div><h1>Roleta</h1><p>Vermelho ou preto pagam o dobro. O verde sai uma vez em cada 15 e multiplica por 14.</p><div class="ctas"><button class="btn gold lg" data-act="game:roleta">Jogar roleta</button><button class="btn ghost lg" data-act="game:coinflip">Coinflip</button></div></div><div class="fan" style="display:grid;place-items:center"><div class="roul-mini"><span class="c-r">4</span><span class="c-b">11</span><span class="c-g">0</span><span class="c-r">5</span><span class="c-b">10</span></div></div></div>`;
  return `<section><div class="hero ${['','s2'][s]}" id="hero">${[slide0,slide1][s]}<div class="dots">${[0,1].map(i=>`<button class="${s===i?'on':''}" data-act="slide:${i}" aria-label="Destaque ${i+1}"></button>`).join('')}</div></div>
  <div class="pills" style="margin-top:16px">${pills()}</div></section>
    <section><div class="sec-h"><div><div class="eyebrow live">Ao vivo · épicos, lendários e míticos</div><h2 style="margin-top:8px">Grandes saques</h2></div></div><div class="pulls" id="pulls">${FEED.length?FEED.map(pullHTML).join(''):'<p class="mut empty">Ainda sem saques. Abre uma caixa para aparecer aqui.</p>'}</div></section>
  <section class="two">
    <div><div class="sec-h"><h2>A acabar</h2><button class="link" data-act="go:market">Market completo</button></div><div class="endl" id="endl">${endingHTML()}</div></div>
    <div><div class="sec-h"><h2>Top jogadores</h2><button class="link" data-act="go:ranking">Ranking completo</button></div>${podium()}</div>
  </section>`;
};
function pills(){
  const on=onlineN(),onl=`<div class="pl c-mut"><span class="ic">●</span><div class="pc"><b data-online>${on}</b><span class="t" data-onlinelbl>${on===1?'jogador online':'jogadores online'}</span></div></div>`;
  if(!logged())return `<div class="pl c-acc"><span class="ic">◷</span><div class="pc"><b>◆${S.cfg.welcome}</b><span class="t">de boas-vindas</span></div><button class="btn acc sm" data-act="auth:reg">Criar conta</button></div>
  <div class="pl c-ok"><span class="ic">▣</span><div class="pc"><b>1 caixa</b><span class="t">grátis por dia</span></div></div>
  <div class="pl c-pur"><span class="ic">7</span><div class="pc"><b>7 dias</b><span class="t">sequência de login</span></div></div>
  <div class="pl c-gold"><span class="ic">★</span><div class="pc"><b>5 níveis</b><span class="t">sistema VIP</span></div></div>
  ${onl}`;
  const dr=dailyReady(),fr=freeReady(),v=vipOf(S.wag),nx=nextVip(S.wag);
  const nextStreak=(Date.now()-S.lastDaily<2*DAY)?S.streak%7+1:1;
  return `<div class="pl c-acc"><span class="ic">◷</span><div class="pc"><b>${dr?'◆'+Math.round(S.cfg.daily[nextStreak-1]*v.mult):'<span data-daily>'+cd(DAY-(Date.now()-S.lastDaily))+'</span>'}</b><span class="t">${dr?'recompensa diária':'próxima recompensa'}</span></div>${dr?'<button class="btn acc sm" data-act="daily">Receber</button>':''}</div>
  <div class="pl c-ok"><span class="ic">▣</span><div class="pc"><b>${fr?'1 caixa':'0 caixas'}</b><span class="t">caixa grátis</span></div>${fr?'<button class="btn ok sm" data-act="free">Abrir</button>':''}</div>
  <div class="pl c-pur"><span class="ic">7</span><div class="pc"><b>${S.streak} ${S.streak===1?'dia':'dias'}</b><span class="t">sequência de login</span></div></div>
  <div class="pl c-gold"><span class="ic">★</span><div class="pc"><b>${nx?fmt(nx.min-S.wag):'Máx.'}</b><span class="t">${nx?'para '+nx.n:'VIP '+v.n}</span></div></div>
  ${onl}`;
}
function pullHTML(p){return `<div class="pull">${card(p.it)}<div class="who"><span class="a" style="background:${colOf(p.u)}">${esc(p.u[0].toUpperCase())}</span><span>${esc(p.u)}</span></div><div class="ago" data-ago="${p.t}">${ago(p.t)}</div></div>`}
function endingHTML(){
  const l=S.listings.filter(x=>x.type==='leilao').sort((a,b)=>a.ends-b.ends).slice(0,4);
  return l.map(x=>{const c=CAT[x.it.id];return `<button class="endi" data-act="go:market:leiloes"><div class="thumb">${card(x.it)}</div><div><b>${esc(nm(x.it))}</b><span class="r${c.r} rc" style="font-size:14px">${RAR[c.r].n}${x.bids?` · ${x.bids} lances`:''}</span><div class="mono" style="font-size:17px;margin-top:4px">${fmt(x.price)} ◆</div><div class="ends" data-ends="${x.ends}">${cd(x.ends-Date.now())}</div></div></button>`}).join('')||'<div class="empty">Sem leilões a acabar.</div>';
}
function board(){
  const me=logged()?[{n:(S.acct?.name||'Tu')+' (tu)',wag:S.wag,items:S.inv.length,me:1}]:[];
  return S.users.filter(u=>!u.ban).map(u=>({n:u.n,wag:u.wag,items:u.items})).concat(me).sort((a,b)=>b.wag-a.wag);
}
function podium(){
  const b=board();if(!b.length)return '<p class="mut empty">Ainda sem jogadores. Os utilizadores aparecem aqui assim que existirem.</p>';
  while(b.length<3)b.push({n:'—',wag:0,items:0,empty:1});const t=[b[1],b[0],b[2]],cls=['p2','p1','p3'],num=[2,1,3];
  return `<div class="podium">${t.map((u,i)=>`<div class="pod ${cls[i]}"><div class="pa" style="background:${colOf(u.n)}">${esc(u.n[0].toUpperCase())}</div><div class="pn">${esc(u.n)}</div><div class="ps">◆ ${fmt(u.wag)} apostados</div><div class="blk">${num[i]}</div></div>`).join('')}</div>`;
}

P.cofres=()=>{
  const cs=S.cases.find(c=>c.id===UI.cs)||S.cases[0];
  const contents=CAT.filter(c=>cs.box?c.box===cs.box:true).sort((a,b)=>b.r-a.r||b.base-a.base);
  const perR=[0,1,2,3,4,5].map(r=>pool(cs,r).length);
  const free=cs.free,fr=freeReady();
  const label=free?(fr?'Abrir grátis':'Disponível em '+cd(DAY-(Date.now()-S.lastFree))):`Abrir por ◆ ${fmt(cs.price)}`;
  return `<section><div class="sec-h"><div><div class="eyebrow">Caixas</div><h2 style="margin-top:8px">${esc(cs.name)}</h2></div><label class="chk"><input type="checkbox" id="fastChk" ${UI.fast?'checked':''}> Abertura rápida</label></div>
  <div class="reelwrap"><div class="marker"></div><div class="reel" id="reel">${reelIdle(cs)}</div></div>
  <div class="case-top" style="margin-top:16px"><div class="odds">${cs.odds.map((o,i)=>`<span class="r${i}"><i></i>${RAR[i].n} ${o}%</span>`).join('')}</div>
  <button class="btn gold lg" id="openBtn" data-act="open:${cs.id}" ${free&&!fr&&logged()?'disabled':''}>${logged()?label:'Entra para abrir'}</button></div></section>
  <section><h3 style="margin-bottom:14px">Todas as caixas</h3><div class="cases">${S.cases.map(c=>`<button class="case ${c.id===cs.id?'on':''}" style="--cc:${c.col}" data-act="case:${c.id}">${caseArt(c)}<b>${esc(c.name)}</b><span class="pr"><span>${c.free?'Grátis · 1 por dia':'◆ '+fmt(c.price)}</span><span class="mut">${(c.odds[4]+c.odds[5]).toFixed(c.odds[4]+c.odds[5]<1?2:1)}% L/M</span></span></button>`).join('')}</div></section>
  <section><h3 style="margin-bottom:6px">Conteúdo da caixa</h3><p class="mut" style="margin-bottom:14px">Probabilidade de cada objeto e quantos já foram abertos. O próximo que saia leva o número seguinte.</p><div class="grid-cards">${contents.map(c=>{const p=perR[c.r]?cs.odds[c.r]/perR[c.r]:0;return `<div>${card(inst(c.id,0))}<div class="mono mut" style="font-size:12.5px;margin-top:6px;text-align:center">${p.toFixed(p<.1?3:2)}% · próximo #${(S.minted[c.id]||0)+1}</div></div>`}).join('')}</div></section>`;
};
function pool(cs,r){return CAT.filter(c=>(cs.box?c.box===cs.box:true)&&c.r===r)}
const idOf=n=>CAT.findIndex(c=>c.name===n);
function rollId(cs,all){const w=cs.odds.map((o,r)=>pool(cs,r,all).length?o:0);if(!w.some(x=>x>0))return null;return pick(pool(cs,pickW(w),all)).id}
function rollItem(cs){return inst(rollId(cs,true),0)}
function tileHTML(it){const c=CAT[it.id];return `<div class="tile r${c.r}">${art(it.id)}<small>${esc(c.name)}</small><small style="color:var(--rc)">${RAR[c.r].n}</small></div>`}
function reelIdle(cs){return Array.from({length:14},()=>tileHTML(rollItem(cs))).join('')}

P.jogos=()=>{
  const g=UI.game;
  return `<section><div class="eyebrow">Jogos</div><h2 style="margin:8px 0 18px">Jogos</h2>
  <div class="tabs"><button class="${g==='roleta'?'on':''}" data-act="game:roleta">Roleta</button><button class="${g==='coinflip'?'on':''}" data-act="game:coinflip">Coinflip</button><button data-act="go:cofres">Cofres</button></div></section>
  <section class="game">${g==='roleta'?roleta():coinflip()}</section>`;
};
function betRow(){
  return `<div class="betrow"><span class="lbl">Aposta</span><input class="inp" id="betIn" type="number" min="1" value="${UI.bet}" inputmode="numeric"><button class="btn ghost sm" data-act="bet:+10">+10</button><button class="btn ghost sm" data-act="bet:+100">+100</button><button class="btn ghost sm" data-act="bet:half">½</button><button class="btn ghost sm" data-act="bet:dbl">x2</button><button class="btn ghost sm" data-act="bet:max">Máx</button>${logged()?`<span class="mono mut">saldo ◆ <span data-bal>${fmt(S.bal)}</span></span>`:''}</div>`;
}
const ORDER=[1,14,2,13,3,12,4,0,11,5,10,6,9,7,8];
const rcol=n=>n===0?'g':n<=7?'r':'b';
function roleta(){
  if(!S.games.roleta.on)return '<div class="panel off">A roleta está desligada pelo administrador.</div>';
  const tiles=Array.from({length:12},()=>ORDER.map(n=>`<div class="rt c-${rcol(n)}">${n}</div>`).join('')).join('');
  const b=UI.rlBet;
  return `<div class="rtrack-w"><div class="marker"></div><div class="rtrack" id="rtrack">${tiles}</div></div>
  <div class="row" style="justify-content:space-between"><div class="hist" id="rhist"><span class="lbl" style="margin-right:4px">Últimos</span>${UI.rlHist.map(n=>`<span class="c-${rcol(n)}">${n}</span>`).join('')}</div><span class="mono mut">aposta máx. ◆ ${fmt(S.games.roleta.max)}</span></div>
  ${betRow()}
  <div class="colors">
    <button class="colbtn c-r ${b==='r'?'on':''}" data-act="rl:r"><b>Vermelho</b><span>1 a 7 · paga x2</span></button>
    <button class="colbtn c-g ${b==='g'?'on':''}" data-act="rl:g"><b>Verde</b><span>0 · paga x14</span></button>
    <button class="colbtn c-b ${b==='b'?'on':''}" data-act="rl:b"><b>Preto</b><span>8 a 14 · paga x2</span></button>
  </div>
  <div><button class="btn gold lg" id="spinBtn" data-act="spin">${logged()?(b?'Girar a roleta':'Escolhe uma cor'):'Entra para jogar'}</button></div>`;
}
function coinflip(){
  if(!S.games.coinflip.on)return '<div class="panel off">O coinflip está desligado pelo administrador.</div>';
  return `<div class="panel"><div class="coin-stage"><div class="coin" id="coin" style="transform:rotateY(${UI.cfRot}deg)"><div class="face ff">ff</div><div class="face q">15</div></div></div>
  <div class="sides"><button class="colbtn ${UI.cfSide==='ff'?'on':''}" style="background:#1b2447" data-act="side:ff"><b style="color:var(--acc)">Lado ff</b><span class="mut">paga x2</span></button><button class="colbtn ${UI.cfSide==='15'?'on':''}" style="background:#2a2310" data-act="side:15"><b style="color:var(--gold)">Lado 15</b><span class="mut">paga x2</span></button></div></div>
  ${betRow()}<div><button class="btn gold lg" id="flipBtn" data-act="flip">${logged()?'Lançar moeda':'Entra para jogar'}</button></div>`;
}

P.market=()=>{
  const t=UI.mtab;
  let body='';
  if(t==='comprar'||t==='leiloes')body=filtersHTML()+`<div id="mlist">${mlistHTML()}</div>`;
  else if(t==='vender')body=sellHTML();
  else body=activityHTML();
  return `<section><div class="eyebrow">Market</div><h2 style="margin:8px 0 18px">Market</h2>
  <div class="tabs"><button class="${t==='comprar'?'on':''}" data-act="mtab:comprar">Comprar</button><button class="${t==='leiloes'?'on':''}" data-act="mtab:leiloes">Leilões</button><button class="${t==='vender'?'on':''}" data-act="mtab:vender">Vender</button><button class="${t==='atividade'?'on':''}" data-act="mtab:atividade">A minha atividade</button></div>
  ${!logged()?'<p class="mut" style="margin-top:16px">Como convidado só podes ver os anúncios. Cria conta para comprar, licitar e vender.</p>':''}${body}</section>`;
};
function filtersHTML(){
  const f=UI.f;
  return `<div class="filters"><input class="inp" id="fq" placeholder="Procurar um objeto ou nº de série…" value="${esc(f.q)}" style="max-width:560px">
  <div class="row"><button class="chip ${f.r<0?'on':''}" data-act="fr:-1">Todas</button>${RAR.map((r,i)=>`<button class="chip r${i} ${f.r===i?'on':''}" data-act="fr:${i}"><i></i>${r.n}</button>`).join('')}</div>
  <div class="row"><span class="lbl">Coleção</span><select class="inp" id="ftype"><option value="">Todas</option>${Object.entries(BOXES).map(([k,n])=>`<option value="${k}" ${f.type===k?'selected':''}>${n}</option>`).join('')}</select>
  <span class="lbl">Ordenar</span><select class="inp" id="fsort"><option value="fim" ${f.sort==='fim'?'selected':''}>A acabar primeiro</option><option value="pa" ${f.sort==='pa'?'selected':''}>Preço mais baixo</option><option value="pd" ${f.sort==='pd'?'selected':''}>Preço mais alto</option><option value="rar" ${f.sort==='rar'?'selected':''}>Raridade</option></select>
  <span class="lbl">Preço</span><input class="inp sm mono" id="fmin" type="number" placeholder="mín" value="${f.min}"><span class="mut">–</span><input class="inp sm mono" id="fmax" type="number" placeholder="máx" value="${f.max}"></div>
  <div class="row"><button class="chip ${f.notmine?'on':''}" data-act="fnot">Os que não tenho</button></div></div>`;
}
function mlistHTML(){
  const f=UI.f,typ=UI.mtab==='leiloes'?'leilao':'fixo',own=new Set(S.inv.map(i=>i.id));
  let l=S.listings.filter(x=>x.type===typ);
  if(f.q){const q=f.q.toLowerCase();l=l.filter(x=>{const c=CAT[x.it.id];return (c.name+' '+BOXES[c.box]+' #'+x.it.s).toLowerCase().includes(q)})}
  if(f.r>=0)l=l.filter(x=>CAT[x.it.id].r===f.r);
  if(f.type)l=l.filter(x=>CAT[x.it.id].box===f.type);
  if(f.min!=='')l=l.filter(x=>x.price>=+f.min);
  if(f.max!=='')l=l.filter(x=>x.price<=+f.max);
  if(f.notmine)l=l.filter(x=>!own.has(x.it.id));
  const so={fim:(a,b)=>a.ends-b.ends,pa:(a,b)=>a.price-b.price,pd:(a,b)=>b.price-a.price,rar:(a,b)=>CAT[b.it.id].r-CAT[a.it.id].r}[f.sort];
  l.sort(so);
  if(!l.length)return '<div class="empty">Nenhum anúncio com estes filtros.</div>';
  return `<div class="count">${l.length} anúncios</div><div class="grid-cards mk">${l.map(lstHTML).join('')}</div>`;
}
function lstHTML(x){
  const v=val(x.it),d=Math.round((x.price/v-1)*100),mine=x.seller==='me',auc=x.type==='leilao';
  const nextBid=x.bids?Math.ceil(x.price*1.06)+1:x.price;
  let btn;
  if(mine)btn=`<button class="btn ghost sm" data-act="unlist:${x.id}" ${auc&&x.bids?'disabled':''}>Retirar</button>`;
  else if(auc)btn=x.top==='me'?`<span class="tag" style="border-color:var(--ok);color:var(--ok)">Estás a ganhar</span>`:`<button class="btn light sm" data-act="bid:${x.id}">Licitar ◆${fmt(nextBid)}</button>`;
  else btn=`<button class="btn light sm" data-act="buy:${x.id}">Comprar</button>`;
  return `<div class="lst">${card(x.it,'button',`data-act="lst:${x.id}"`)}<div class="lmeta"><span class="tag">${auc?`Leilão · ${x.bids} lances`:'Preço fixo'}</span><span class="ends" data-ends="${x.ends}">${cd(x.ends-Date.now())}</span></div>
  <div class="lmeta"><span class="price">${fmt(x.price)} <span class="dm">◆</span></span>${btn}</div>
  <div class="lfoot"><span>${mine?'o teu anúncio':esc(x.seller)}</span><span class="${d>0?'up':'down'}">${d>0?'+':''}${d}% val.</span></div></div>`;
}
function sellHTML(){
  if(!logged())return `<div class="empty" style="margin-top:20px">Entra na tua conta para vender itens.<br><br><button class="btn acc" data-act="auth:login">Entrar</button></div>`;
  const mine=S.listings.filter(x=>x.seller==='me');
  return `<div style="margin-top:22px" class="mut">Taxa do market: ${S.cfg.fee}%${vipOf(S.wag).disc?` (−${vipOf(S.wag).disc}% pelo teu VIP)`:''}. Escolhe um item do inventário para pôr à venda.</div>
  ${mine.length?`<h3 style="margin:22px 0 12px">Os teus anúncios</h3><div class="grid-cards">${mine.map(lstHTML).join('')}</div>`:''}
  <h3 style="margin:26px 0 12px">Inventário</h3>${S.inv.length?`<div class="grid-cards">${S.inv.slice().sort((a,b)=>val(b)-val(a)).map(i=>card(i,'button',`data-act="sell:${i.u}"`)).join('')}</div>`:'<div class="empty">O inventário está vazio. Abre uma caixa para começar.</div>'}`;
}
function activityHTML(){
  if(!logged())return `<div class="empty" style="margin-top:20px">Entra para ver a tua atividade.</div>`;
  const t=S.tx.filter(x=>x.tipo==='market');
  return `<div style="margin-top:22px">${txTable(t)}</div>`;
}
function txTable(t){
  if(!t.length)return '<div class="empty">Ainda não há movimentos.</div>';
  return `<div class="tbl-w"><table><thead><tr><th>Data</th><th>Tipo</th><th>Descrição</th><th class="num">Valor</th><th class="num">Saldo</th></tr></thead><tbody>${t.slice(0,80).map(x=>`<tr><td class="mono">${new Date(x.t).toLocaleString('pt-PT',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'})}</td><td>${{jogo:'Jogo',cofre:'Caixa',market:'Market',diario:'Diário',item:'Item',admin:'Admin'}[x.tipo]||x.tipo}</td><td>${esc(x.desc)}</td><td class="num ${x.amt>0?'pos':x.amt<0?'neg':''}">${x.amt>0?'+':''}${fmt(x.amt)}</td><td class="num">${fmt(x.bal)}</td></tr>`).join('')}</tbody></table></div>`;
}

P.ranking=()=>{
  const b=board();
  return `<section><div class="eyebrow">Leaderboard</div><h2 style="margin:8px 0 6px">Ranking semanal</h2><p class="mut">Ordenado pelo total apostado esta semana.</p>${podium()}</section>
  <section><div class="tbl-w"><table><thead><tr><th>#</th><th>Jogador</th><th>VIP</th><th class="num">Apostado</th><th class="num">Itens</th></tr></thead><tbody>${b.map((u,i)=>`<tr ${u.me?'style="background:#161c33"':''}><td class="mono">${i+1}</td><td><span class="who"><span class="a" style="background:${colOf(u.n)}">${esc(u.n[0].toUpperCase())}</span><span>${esc(u.n)}</span></span></td><td><span style="color:${vipColor(u.wag)}">${vipOf(u.wag).n}</span></td><td class="num">◆ ${fmt(u.wag)}</td><td class="num">${fmt(u.items)}</td></tr>`).join('')}</tbody></table></div></section>`;
};

P.vip=()=>{
  const v=vipOf(S.wag),nx=nextVip(S.wag),pct=nx?Math.min(100,(S.wag-v.min)/(nx.min-v.min)*100):100;
  return `<section><div class="eyebrow">Sistema VIP</div><h2 style="margin:8px 0 18px">Sistema VIP</h2>
  ${logged()?`<div class="panel" style="display:flex;flex-direction:column;gap:12px"><div class="row" style="justify-content:space-between"><span>O teu nível: <b style="color:${vipColor(S.wag)};font-family:var(--f-disp);font-size:22px">${v.n}</b></span><span class="mono mut">◆ ${fmt(S.wag)} apostados</span></div><div class="prog"><i style="width:${pct}%"></i></div><span class="mut">${nx?`Faltam ◆ ${fmt(nx.min-S.wag)} para ${nx.n}.`:'Chegaste ao nível máximo.'}</span></div>`:`<div class="panel row" style="justify-content:space-between"><span class="mut">Como convidado podes ver os níveis. Cria conta para começar a subir.</span><button class="btn acc" data-act="auth:reg">Criar conta</button></div>`}
  </section><section><div class="vipc">${S.vip.map((l,i)=>`<div class="vl ${logged()&&l===v?'on':''}"><b style="color:${VIPC[i]}">${l.n}</b><span class="mono mut">desde ◆ ${fmt(l.min)}</span><span>Diário x${l.mult}</span><span>Taxa do market −${l.disc}%</span></div>`).join('')}</div>
  <p class="mut" style="margin-top:16px;max-width:70ch">O nível sobe com o total apostado em jogos e caixas. O multiplicador aplica-se à recompensa diária e o desconto à taxa que pagas quando vendes no market.</p></section>`;
};

P.perfil=()=>{
  if(!logged())return gate('Perfil e inventário');
  const inv=S.inv.slice().sort((a,b)=>val(b)-val(a)),tot=inv.reduce((s,i)=>s+val(i),0),v=vipOf(S.wag);
  return `<section class="prof"><div class="ava" style="--vipc:${vipColor(S.wag)}">${esc((S.acct?.name||'J')[0].toUpperCase())}</div><div><div class="eyebrow">Perfil${S.role==='admin'?' · admin':''}</div><h2 style="margin-top:6px">${esc(S.acct?.name||'Jogador')}</h2><span style="color:${vipColor(S.wag)}">VIP ${v.n}</span><span class="mut"> · ${esc(S.acct?.email||'')}</span></div><button class="btn ghost logout" data-act="logout">Terminar sessão</button></section>
  <section class="stats"><div class="stat"><span class="mut">Saldo</span><b>◆ ${fmt(S.bal)}</b></div><div class="stat"><span class="mut">Valor do inventário</span><b>◆ ${fmt(tot)}</b></div><div class="stat"><span class="mut">Caixas abertas</span><b>${S.opened}</b></div><div class="stat"><span class="mut">Total apostado</span><b>◆ ${fmt(S.wag)}</b></div></section>
  <section><div class="sec-h"><h3>Inventário · ${inv.length} itens</h3><div class="row"><button class="link" data-act="go:colecao">Ver a coleção</button><button class="link" data-act="go:carteira">Depositar ou levantar</button></div></div>${inv.length?`<div class="grid-cards">${inv.map(i=>card(i,'button',`data-act="item:${i.u}"`)).join('')}</div>`:'<div class="empty">Ainda não tens itens. <button class="link" data-act="go:cofres">Abre uma caixa</button>.</div>'}</section>`;
};
function gate(t){return `<section class="empty" style="padding:60px 20px"><h2 style="margin-bottom:12px">${t}</h2><p style="margin-bottom:20px">Esta área é só para jogadores com conta.</p><button class="btn acc" data-act="auth:reg">Criar conta</button> <button class="btn ghost" data-act="auth:login">Entrar</button></section>`}

P.carteira=()=>{
  if(!logged())return gate('Carteira e transações');
  const f=UI.txf,t=f?S.tx.filter(x=>x.tipo===f):S.tx;
  return `<section><div class="eyebrow">Carteira</div><h2 style="margin:8px 0 6px">Carteira</h2><p class="mut" style="max-width:68ch">O saldo é fictício. Ganhas fichas a jogar e com a recompensa diária. Aqui podes depositar itens da tua conta externa (simulada) e levantá-los de volta.</p></section>
  <section class="stats" style="grid-template-columns:repeat(3,minmax(0,1fr))"><div class="stat"><span class="mut">Saldo</span><b>◆ ${fmt(S.bal)}</b></div><div class="stat"><span class="mut">Ganhos em jogos</span><b>◆ ${fmt(S.won)}</b></div><div class="stat"><span class="mut">Itens no ff15</span><b>${S.inv.length}</b></div></section>
  <section class="two"><div><h3 style="margin-bottom:12px">Depositar itens</h3><p class="mut" style="margin-bottom:12px;font-size:14px">Conta externa (simulada)</p><div class="mini">${S.ext.length?S.ext.map(i=>miniHTML(i,`<button class="btn light sm" data-act="dep:${i.u}">Depositar</button>`)).join(''):'<div class="empty">Não tens itens na conta externa.</div>'}</div></div>
  <div><h3 style="margin-bottom:12px">Levantar itens</h3><p class="mut" style="margin-bottom:12px;font-size:14px">Do teu inventário ff15 para a conta externa</p><div class="mini">${S.inv.length?S.inv.slice().sort((a,b)=>val(b)-val(a)).slice(0,6).map(i=>miniHTML(i,`<button class="btn ghost sm" data-act="wd:${i.u}">Levantar</button>`)).join(''):'<div class="empty">O inventário está vazio.</div>'}</div></div></section>
  <section><div class="sec-h"><h3>Histórico de transações</h3><select class="inp" id="txf" style="height:42px"><option value="">Todos</option>${[['jogo','Jogos'],['cofre','Caixas'],['market','Market'],['diario','Diário'],['item','Itens'],['admin','Admin']].map(([k,n])=>`<option value="${k}" ${f===k?'selected':''}>${n}</option>`).join('')}</select></div>${txTable(t)}</section>`;
};
function miniHTML(i,btn){const c=CAT[i.id];return `<div class="mini-i r${c.r}"><div class="sw">${art(i.id)}</div><div><b>${esc(c.name)}</b><span class="mono mut" style="font-size:13px">#${i.s} · ◆ ${fmt(val(i))}</span></div>${btn}</div>`}

P.faq=()=>{
  const q=[
    ['As fichas valem dinheiro?','Não. O ff15 é um protótipo académico. As fichas (◆) são fictícias, não se compram nem se trocam por dinheiro.'],
    ['Como ganho fichas?',`Recebes ◆ ${S.cfg.welcome} ao criar conta, uma recompensa diária que cresce durante 7 dias seguidos, e ganhas a jogar na roleta e no coinflip ou vendendo itens.`],
    ['Porque tenho de ter 18 anos?','Mesmo sem dinheiro real, a mecânica imita jogos de azar. O registo pede a data de nascimento e bloqueia menores de 18.'],
    ['O que quer dizer #201/215 num objeto?','O primeiro número é o do teu exemplar: se já tinham sido abertos 200 Rolex Daytona, o que abres é o #201. O segundo número é o total aberto até agora e vai subindo à medida que outros jogadores abrem o mesmo objeto. Não há limite de exemplares, mas um número baixo vale mais para os colecionadores.'],
    ['O valor dos objetos é real?','O valor em ◆ segue o preço de referência do objeto verdadeiro, mas é tudo fictício. Não recebes nenhum Rolex nem Ferrari, nem as fichas valem dinheiro.'],
    ['Quais são as probabilidades das caixas?','Estão em cada caixa, por raridade e por objeto. Só o administrador as pode alterar e a soma tem de dar sempre 100%.'],
    ['Como funciona o market?',`Podes pôr itens a preço fixo ou em leilão. Quando vendes paga-se uma taxa de ${S.cfg.fee}%, mais baixa com VIP. Nos leilões, se alguém licitar mais do que tu, as fichas voltam para o teu saldo.`]
  ];
  return `<section><div class="eyebrow">FAQ e suporte</div><h2 style="margin:8px 0 18px">Perguntas frequentes</h2>${q.map(([a,b])=>`<details><summary>${a}</summary><p>${b}</p></details>`).join('')}</section>
  <section class="panel" style="max-width:640px"><h3 style="margin-bottom:6px">Falar com o suporte</h3><p class="mut" style="margin-bottom:16px">Respondemos por email em 24 horas.</p>
  <form class="form" id="supForm"><label>Assunto<select class="inp" id="supSub"><option>Conta e login</option><option>Saldo e transações</option><option>Caixas e jogos</option><option>Market</option><option>Outro</option></select></label><label>Mensagem<textarea class="inp" id="supMsg" rows="4" placeholder="Descreve o problema" required></textarea></label><button class="btn acc" style="align-self:flex-start">Enviar pedido</button></form></section>`;
};

P.admin=()=>{
  if(S.role!=='admin')return `<section class="empty" style="padding:60px 20px"><h2 style="margin-bottom:12px">Backoffice</h2><p>Só o administrador tem acesso.</p></section>`;
  const t=UI.atab;
  let body='';
  if(t==='cofres'){
    body=`<div style="overflow-x:auto"><div class="adm-list"><div class="adm-case adm-h"><span>Caixa</span><span>Preço ◆</span>${RAR.map(r=>`<span>${r.n} %</span>`).join('')}<span>Soma · margem</span><span></span></div>
    ${S.cases.map(c=>{return `<div class="adm-case"><b>${esc(c.name)}</b><input class="inp" id="ap-${c.id}" type="number" min="0" value="${c.price}" ${c.free?'disabled':''}>${c.odds.map((o,i)=>`<input class="inp" id="ao-${c.id}-${i}" type="number" step="0.01" min="0" value="${o}" data-sum="${c.id}">`).join('')}<span class="ev" id="as-${c.id}">${sumHTML(c.odds,c.price,c)}</span><button class="btn light sm" data-act="asave:${c.id}">Guardar</button></div>`}).join('')}</div></div>
    <p class="mut" style="margin-top:14px;font-size:14px">Margem = (preço − valor esperado) ÷ preço. Valor esperado calculado com o valor base médio de cada raridade.</p>`;
  }else if(t==='itens'){
    body=`<div class="tbl-w"><table><thead><tr><th>Objeto</th><th>Caixa</th><th>Raridade</th><th>Valor ◆</th><th class="num">Já abertos</th><th class="num">Próximo nº</th><th></th></tr></thead><tbody>${CAT.map(c=>`<tr><td>${esc(c.name)}</td><td>${BOXES[c.box]}</td><td><span class="r${c.r} rc">${RAR[c.r].n}</span></td><td><input class="inp sm mono" id="iv-${c.id}" type="number" min="1" value="${c.base}" style="width:110px"></td><td class="num">${fmt(S.minted[c.id]||0)}</td><td class="num">#${(S.minted[c.id]||0)+1}</td><td><button class="btn light sm" data-act="isave:${c.id}">Guardar</button></td></tr>`).join('')}</tbody></table></div><p class="mut" style="margin-top:12px;font-size:14px">Não há limite de exemplares. Cada vez que alguém abre um objeto, ele recebe o número seguinte.</p>`;
  }else if(t==='jogos'){
    body=`<div class="mini" style="max-width:640px">${[['roleta','Roleta'],['coinflip','Coinflip']].map(([k,n])=>`<div class="mini-i"><div><b>${n}</b><span class="mut" style="font-size:14px">${S.games[k].on?'Ligado':'Desligado'}</span></div><label class="lbl">Aposta máx.</label><input class="inp sm mono" id="gm-${k}" type="number" value="${S.games[k].max}"><button class="btn ${S.games[k].on?'ghost':'ok'} sm" data-act="gtog:${k}">${S.games[k].on?'Desligar':'Ligar'}</button><button class="btn light sm" data-act="gsave:${k}">Guardar</button></div>`).join('')}</div>`;
  }else if(t==='users'){
    const me=`<tr style="background:#161c33"><td>${esc(S.acct?.name||'Admin')} (tu)</td><td><input class="inp sm mono" id="ub-me" type="number" value="${Math.round(S.bal)}"></td><td class="num">◆ ${fmt(S.wag)}</td><td>${vipOf(S.wag).n}</td><td><span class="st okk">Ativo</span></td><td><button class="btn light sm" data-act="ubal:me">Guardar saldo</button></td></tr>`;
    const add=`<form id="addUser" class="row" style="gap:10px;margin-bottom:16px;flex-wrap:wrap;align-items:end"><div><label class="lbl">Nome</label><input class="inp sm" id="au-n" maxlength="24" required placeholder="ex.: rita.xp"></div><div><label class="lbl">Saldo ◆</label><input class="inp sm mono" id="au-b" type="number" min="0" value="1000"></div><div><label class="lbl">Total apostado ◆</label><input class="inp sm mono" id="au-w" type="number" min="0" value="0"></div><button class="btn acc sm">Adicionar utilizador</button></form>`;
    body=add+`<div class="tbl-w"><table><thead><tr><th>Utilizador</th><th>Saldo ◆</th><th class="num">Apostado</th><th>VIP</th><th>Estado</th><th></th></tr></thead><tbody>${me}${S.users.map((u,i)=>`<tr><td>${esc(u.n)}</td><td><input class="inp sm mono" id="ub-${i}" type="number" value="${u.bal}"></td><td class="num">◆ ${fmt(u.wag)}</td><td>${vipOf(u.wag).n}</td><td><span class="st ${u.ban?'ban':'okk'}">${u.ban?'Banido':'Ativo'}</span></td><td class="row" style="flex-wrap:nowrap"><button class="btn light sm" data-act="ubal:${i}">Guardar saldo</button><button class="btn ghost sm" data-act="uban:${i}">${u.ban?'Reativar':'Banir'}</button><button class="btn ghost sm" data-act="udel:${i}">Remover</button></td></tr>`).join('')}</tbody></table></div>`;
  }else{
    body=`<div class="two"><div class="panel form"><h3>Taxas e preços</h3><label>Taxa do market (%)<input class="inp mono" id="cf-fee" type="number" step="0.5" value="${S.cfg.fee}"></label><label>Venda instantânea (% do valor)<input class="inp mono" id="cf-sell" type="number" value="${S.cfg.sell}"></label><label>Bónus de boas-vindas ◆<input class="inp mono" id="cf-wel" type="number" value="${S.cfg.welcome}"></label><label>Recompensa diária, dias 1 a 7<div class="row">${S.cfg.daily.map((d,i)=>`<input class="inp sm mono" id="cf-d${i}" type="number" value="${d}" style="width:70px">`).join('')}</div></label><button class="btn acc" data-act="cfsave" style="align-self:flex-start">Guardar</button></div>
    <div class="panel form"><h3>Níveis VIP</h3>${S.vip.map((l,i)=>`<div class="row"><b style="width:90px;color:${VIPC[i]}">${l.n}</b><label style="flex-direction:row;align-items:center">desde<input class="inp sm mono" id="vm-${i}" type="number" value="${l.min}" ${i===0?'disabled':''}></label><label style="flex-direction:row;align-items:center">x<input class="inp sm mono" id="vx-${i}" type="number" step="0.05" value="${l.mult}" style="width:70px"></label><label style="flex-direction:row;align-items:center">−<input class="inp sm mono" id="vd-${i}" type="number" value="${l.disc}" style="width:60px">%</label></div>`).join('')}<button class="btn acc" data-act="vipsave" style="align-self:flex-start">Guardar VIP</button>
    <h3 style="margin-top:14px">Demonstração</h3><div class="row"><button class="btn ghost" data-act="resettimers">Repor diário e caixa grátis</button><button class="btn ghost" data-act="resetall" style="color:var(--bad)">${UI.confirmReset?'Confirmar: apagar tudo':'Apagar dados da demo'}</button></div></div></div>`;
  }
  return `<div class="only-pc empty" style="padding:50px 20px"><h2 style="margin-bottom:10px">Backoffice só no PC</h2><p>Abre o ff15 num ecrã maior para gerir caixas, objetos, utilizadores e taxas.</p></div>
  <div class="adm-wrap" style="display:flex;flex-direction:column;gap:22px"><section><div class="eyebrow">Backoffice</div><h2 style="margin:8px 0 18px">Backoffice</h2>
  <div class="tabs">${[['cofres','Caixas e probabilidades'],['itens','Objetos e tiragens'],['jogos','Jogos'],['users','Utilizadores'],['config','Taxas, preços e VIP']].map(([k,n])=>`<button class="${t===k?'on':''}" data-act="atab:${k}">${n}</button>`).join('')}</div></section><section>${body}</section></div>`;
};
function evOf(o,cs){return o.reduce((s,p,r)=>{const a=pool(cs,r,true);return a.length?s+p/100*a.reduce((x,c)=>x+c.base,0)/a.length:s},0)}
function sumHTML(o,price,cs){const s=o.reduce((a,b)=>a+b,0),ev=evOf(o,cs),ok=Math.abs(s-100)<.001;return `<span class="${ok?'pos':'neg'}">${+s.toFixed(2)}%</span> · ${price?Math.round((price-ev)/price*100)+'%':'grátis'}<br><span class="mut">VE ◆${fmt(ev)}</span>`}

/* ---------- preços de mercado ---------- */
const HIST={};
function seeded(n){let x=(n*7919+104729)%233280;return()=>{x=(x*9301+49297)%233280;return x/233280}}
function history(id){
  if(HIST[id])return HIST[id];
  const c=CAT[id],rnd=seeded(id+11),vb=[60,30,14,6,2,.7][c.r],out=[];
  let p=c.base*(1+rnd()*.5);const d0=new Date();d0.setHours(12,0,0,0);
  for(let d=29;d>=0;d--){p*=1+(rnd()-.53)*.14;p=Math.max(c.base*.55,Math.min(c.base*1.9,p));out.push({t:d0.getTime()-d*DAY,p:Math.max(1,Math.round(p)),v:Math.round(vb*(.4+rnd()*1.2))})}
  return HIST[id]=out;
}
const median=a=>{if(!a.length)return 0;const s=a.slice().sort((x,y)=>x-y),m=s.length>>1;return s.length%2?s[m]:Math.round((s[m-1]+s[m])/2)};
const dShort=t=>new Date(t).toLocaleDateString('pt-PT',{day:'numeric',month:'short'}).replace('.','');
function smooth(P){let d=`M${P[0][0].toFixed(1)},${P[0][1].toFixed(1)}`;for(let i=0;i<P.length-1;i++){const a=P[i-1]||P[i],b=P[i],c=P[i+1],e=P[i+2]||c;d+=` C${(b[0]+(c[0]-a[0])/6).toFixed(1)},${(b[1]+(c[1]-a[1])/6).toFixed(1)} ${(c[0]-(e[0]-b[0])/6).toFixed(1)},${(c[1]-(e[1]-b[1])/6).toFixed(1)} ${c[0].toFixed(1)},${c[1].toFixed(1)}`}return d}
function chartHTML(id,days){
  const h=history(id).slice(-days),W=900,H=220,L=10,R=96,T=16,B=36,iw=W-L-R,ih=H-T-B;
  const ps=h.map(x=>x.p),max=Math.max(...ps)*1.08,min=Math.min(...ps)*.85,med=median(ps),vmax=Math.max(1,...h.map(x=>x.v));
  const X=i=>L+(h.length<2?iw/2:i*iw/(h.length-1)),Y=v=>T+ih-(v-min)/(max-min)*ih;
  const P=h.map((x,i)=>[X(i),Y(x.p)]),line=smooth(P),g='ch'+(++gid),bw=Math.max(3,iw/h.length*.45);
  const ticks=[0,.25,.5,.75,1].map(f=>Math.round(f*(h.length-1)));
  return `<svg viewBox="0 0 ${W} ${H}" class="chart" role="img" aria-label="Preço mediano por dia nos últimos ${days} dias"><defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="currentColor" stop-opacity=".45"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient></defs>
  <line x1="${L}" x2="${W-R}" y1="${T}" y2="${T}" class="grid"/><text x="${W-R+10}" y="${T+4}" class="ax">${fmt(max)}</text>
  ${h.map((x,i)=>`<rect x="${(X(i)-bw/2).toFixed(1)}" y="${(T+ih-x.v/vmax*34).toFixed(1)}" width="${bw.toFixed(1)}" height="${(x.v/vmax*34).toFixed(1)}" rx="2" fill="currentColor" opacity=".28"><title>${dShort(x.t)}: ${x.v} vendas</title></rect>`).join('')}
  <path d="${line} L${X(h.length-1)},${T+ih} L${X(0)},${T+ih} Z" fill="url(#${g})"/>
  <path d="${line}" fill="none" stroke="currentColor" stroke-width="2.5"/>
  <line x1="${L}" x2="${W-R}" y1="${Y(med).toFixed(1)}" y2="${Y(med).toFixed(1)}" class="medl"/><text x="${W-R+10}" y="${(Y(med)+4).toFixed(1)}" class="ax strong">med. ${fmt(med)}</text>
  ${P.map((p,i)=>`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${days>7?3:4.5}" fill="var(--bg2)" stroke="currentColor" stroke-width="2"><title>${dShort(h[i].t)}: mediana ◆ ${fmt(h[i].p)}</title></circle>`).join('')}
  <line x1="${L}" x2="${W-R}" y1="${T+ih}" y2="${T+ih}" class="grid"/>
  ${ticks.map(i=>`<text x="${X(i).toFixed(1)}" y="${H-10}" class="ax" text-anchor="${i===0?'start':i===h.length-1?'end':'middle'}">${dShort(h[i].t)}</text>`).join('')}</svg>`;
}
function statsHTML(id){
  const h=history(id),m7=median(h.slice(-7).map(x=>x.p)),m30=median(h.map(x=>x.p)),s30=h.reduce((s,x)=>s+x.v,0);
  return `<div><span class="mut">Mediana 7 dias</span><b>${fmt(m7)} <span class="dm">◆</span></b></div><div><span class="mut">Mediana 30 dias</span><b>${fmt(m30)} <span class="dm">◆</span></b></div><div><span class="mut">Vendas em 30 dias</span><b>${fmt(s30)}</b></div>`;
}
function salesHTML(id){
  const h=history(id).slice().reverse(),rnd=seeded(id+99),rows=[];
  for(const d of h){if(!d.v)continue;rows.push({t:d.t+Math.floor(rnd()*10)*H,p:Math.max(1,Math.round(d.p*(.93+rnd()*.14))),u:sellers()[Math.floor(rnd()*sellers().length)],s:1+Math.floor(rnd()*Math.max(1,S.minted[id]||1))});if(rows.length>=8)break}
  return rows.length?`<div class="tbl-w"><table><thead><tr><th>Data</th><th>Exemplar</th><th>Comprador</th><th class="num">Preço</th></tr></thead><tbody>${rows.map(r=>`<tr><td class="mono">${dShort(r.t)}</td><td class="mono">#${r.s}</td><td>${esc(r.u)}</td><td class="num">◆ ${fmt(r.p)}</td></tr>`).join('')}</tbody></table></div>`:'<p class="mut">Sem vendas recentes.</p>';
}
function lstView(id){
  const x=S.listings.find(l=>l.id===id);if(!x)return toast('Este anúncio já não existe.',1);
  const c=CAT[x.it.id],auc=x.type==='leilao',mine=x.seller==='me',has=S.inv.some(i=>i.id===c.id),nb=x.bids?Math.ceil(x.price*1.06)+1:x.price;
  let act='';
  if(mine)act=`<button class="btn ghost" data-act="unlist:${x.id}" ${auc&&x.bids?'disabled':''}>Retirar anúncio</button>`;
  else if(auc)act=x.top==='me'?`<span class="tag" style="border-color:var(--ok);color:var(--ok)">Estás a ganhar este leilão</span>`:`<button class="btn gold" data-act="bid:${x.id}">Licitar ◆ ${fmt(nb)}</button>`;
  else act=`<button class="btn gold" data-act="buy:${x.id}">Comprar por ◆ ${fmt(x.price)}</button>`;
  UI.mview=x.it.id;
  modal(`<div class="mv-h"><h2>${esc(c.name)}</h2></div>
  <div class="mv-top"><div class="mv-card">${card(x.it)}<button class="link" data-act="cfind:${c.id}">Ver na coleção</button></div>
  <div class="mv-info"><div class="row" style="justify-content:space-between"><div class="row" style="gap:10px"><span class="tag">${auc?`Leilão · ${x.bids} lances`:'Preço fixo'}</span><span class="r${c.r} rc" style="font-weight:600">${RAR[c.r].n}</span><span class="mut">vendido por <b style="color:var(--fg)">${mine?'ti':esc(x.seller)}</b></span></div><span class="own ${has?'yes':''}">${has?'Já tens':'Ainda não tens'}</span></div>
  <div class="pbox"><div><span class="mut">${auc&&x.bids?'Lance atual':'Preço'}</span><span class="price">${fmt(x.price)} <span class="dm">◆</span></span></div><div style="text-align:right"><span class="mut">Estado</span><span class="ends big" data-ends="${x.ends}">${cd(x.ends-Date.now())}</span></div></div>
  <div class="row">${act}</div><p class="mut" style="font-size:14px">Exemplar #${x.it.s} · ${'Caixa '+BOXES[c.box]} · valor de referência ◆ ${fmt(c.base)}</p></div></div>
  <div class="mv-mk"><h3 style="font-size:17px;font-family:var(--f-body);font-weight:600">Preços de mercado</h3>
  <div class="row" style="justify-content:space-between;align-items:flex-end"><div class="mstats" id="mstats">${statsHTML(c.id)}</div><div class="seg" id="mrange"><button data-act="mrange:7" class="${UI.mrange===7?'on':''}">7d</button><button data-act="mrange:30" class="${UI.mrange===30?'on':''}">30d</button></div></div>
  <div class="mchart r${c.r}" id="mchart">${chartHTML(c.id,UI.mrange)}</div>
  <details class="sales"><summary>Últimas vendas</summary>${salesHTML(c.id)}</details></div>`,'xl');
}

/* ---------- coleção ---------- */
P.colecao=()=>{
  if(!logged())return gate('A minha coleção');
  const f=UI.cf,own={};S.inv.forEach(i=>(own[i.id]=own[i.id]||[]).push(i));
  const uniq=Object.keys(own).length,dups=S.inv.length-uniq,pct=uniq/CAT.length*100;
  const dupVal=Object.values(own).reduce((s,a)=>s+a.slice().sort((x,y)=>x.s-y.s).slice(1).reduce((t,i)=>t+Math.round(val(i)*S.cfg.sell/100),0),0);
  const cols=Object.entries(BOXES).map(([k,n])=>{const all=CAT.filter(c=>c.box===k),h=all.filter(c=>own[c.id]).length;return {n,h,t:all.length}}).sort((a,b)=>b.h/b.t-a.h/a.t);
  return `<section class="col-top"><div><div class="eyebrow" style="color:var(--acc)">Álbum · Coleção</div><h1 class="col-h">A minha coleção</h1>
  <div class="col-stats"><div><b>${uniq}<span>/${CAT.length}</span></b><small>objetos únicos</small></div><div><b style="color:var(--acc)">${pct.toFixed(1).replace('.',',')}%</b><small>completa</small></div><div><b>${dups}</b><small>repetidos</small></div></div>
  <button class="btn ghost sm" data-act="recycle" ${dups?'':'disabled'}>${UI.confirmRecycle?`Confirmar: vender ${dups} repetidos por ◆ ${fmt(dupVal)}`:'♻ Reciclar repetidos'}</button></div>
  <div class="col-bars">${cols.map(c=>`<div class="cb"><span>${c.n}</span><div class="prog"><i style="width:${Math.max(c.h?3:0,c.h/c.t*100)}%"></i></div><span class="mono">${c.h}/${c.t}</span></div>`).join('')}</div></section>
  <section><div class="filters" style="margin-top:0"><input class="inp" id="cq" placeholder="Procurar um objeto ou coleção…" value="${esc(f.q)}" style="max-width:560px">
  <div class="row"><button class="chip ${f.r<0?'on':''}" data-act="cfr:-1">Todas</button>${RAR.map((r,i)=>`<button class="chip r${i} ${f.r===i?'on':''}" data-act="cfr:${i}"><i></i>${r.n}</button>`).join('')}</div>
  <div class="row"><span class="lbl">Coleção</span><select class="inp" id="cbox"><option value="">Todas</option>${Object.entries(BOXES).map(([k,n])=>`<option value="${k}" ${f.box===k?'selected':''}>${n}</option>`).join('')}</select>
  <span class="lbl">Objetos</span><select class="inp" id="cown"><option value="tenho" ${f.own==='tenho'?'selected':''}>Que tenho</option><option value="falta" ${f.own==='falta'?'selected':''}>Que me faltam</option><option value="todos" ${f.own==='todos'?'selected':''}>Todos</option></select>
  <span class="lbl">Ordenar</span><select class="inp" id="csort"><option value="rar" ${f.sort==='rar'?'selected':''}>Raridade</option><option value="num" ${f.sort==='num'?'selected':''}>Número</option><option value="val" ${f.sort==='val'?'selected':''}>Valor</option></select></div></div>
  <div id="clist">${colListHTML(own)}</div></section>`;
};
function colListHTML(own){
  if(!own){own={};S.inv.forEach(i=>(own[i.id]=own[i.id]||[]).push(i))}
  const f=UI.cf;let l=CAT.slice();
  if(f.own==='tenho')l=l.filter(c=>own[c.id]);else if(f.own==='falta')l=l.filter(c=>!own[c.id]);
  if(f.r>=0)l=l.filter(c=>c.r===f.r);if(f.box)l=l.filter(c=>c.box===f.box);
  if(f.q){const q=f.q.toLowerCase();l=l.filter(c=>(c.name+' '+BOXES[c.box]).toLowerCase().includes(q))}
  const best=c=>own[c.id]?own[c.id].slice().sort((a,b)=>a.s-b.s)[0]:null;
  l.sort({rar:(a,b)=>b.r-a.r||b.base-a.base,num:(a,b)=>(best(a)?.s||1e9)-(best(b)?.s||1e9),val:(a,b)=>b.base-a.base}[f.sort]);
  if(!l.length)return `<div class="empty">${f.own==='tenho'&&!S.inv.length?'Ainda não tens objetos. <button class="link" data-act="go:cofres">Abre uma caixa</button>.':'Nada com estes filtros.'}</div>`;
  return `<div class="count">${l.length} ${l.length===1?'objeto':'objetos'}</div><div class="grid-cards">${l.map(c=>{const b=best(c);
    if(!b)return `<div class="alb miss">${card(inst(c.id,0))}<span class="cnt">Não tens</span><div class="cfoot"><span class="mono mut">≈ ${fmt(c.base)} ◆</span><button class="btn ghost sm" data-act="mfind:${c.id}">Procurar</button></div></div>`;
    return `<div class="alb">${card(b,'button',`data-act="view:${b.u}"`)}${own[c.id].length>1?`<span class="cnt">x${own[c.id].length}</span>`:''}<div class="cfoot"><span class="mono mut">≈ ${fmt(c.base)} ◆</span><button class="btn ghost sm" data-act="sell:${b.u}">Vender</button></div></div>`}).join('')}</div>`;
}
function itemView(u){
  const it=S.inv.find(i=>i.u===u);if(!it)return;const c=CAT[it.id],sp=Math.round(val(it)*S.cfg.sell/100);
  const players=Math.max(1,Math.round((S.minted[c.id]||1)*.62));
  const since=it.t?new Date(it.t).toLocaleDateString('pt-PT',{day:'2-digit',month:'2-digit',year:'numeric'}):'—';
  modal(`<div class="tilt-wrap" id="tiltWrap"><div class="tilt" id="tilt" data-act="tflip"><div class="tface tfront">${card(it)}<div class="shine"></div></div>
  <div class="tface tback r${c.r}"><div class="row" style="justify-content:space-between"><span class="rc" style="font-weight:600;font-size:14px">${RAR[c.r].n}</span><span class="mono" style="font-size:13px">#${it.s}/${Math.max(S.minted[c.id]||0,it.s)}</span></div>
  <h3 class="tb-name">${esc(c.name)}</h3><p class="mut" style="font-size:14px">${'Caixa '+BOXES[c.box]}</p>
  <div class="tb-grid"><div><small>Valor</small><b>◆ ${fmt(c.base)}</b></div><div><small>Raridade</small><b class="rc">${RAR[c.r].n}</b></div><div><small>Jogadores que o têm</small><b>${fmt(players)}</b></div><div><small>Tens desde</small><b>${since}</b></div></div>
  <div class="tb-foot"><button class="link" data-act="mfind:${c.id}">Ver no market</button><span class="mark"><span>ff</span></span></div></div></div></div>
  <p class="hint">Move o rato ou o dedo para inclinar · toca no objeto para o virar</p>
  <div class="row" style="justify-content:center"><button class="btn gold sm" data-act="qsell:${u}">Vender já por ◆ ${fmt(sp)}</button><button class="btn light sm" data-act="sell:${u}">Pôr no market</button><button class="btn ghost sm" data-act="wd:${u}">Levantar</button></div>`,'bare');
  const w=$('#tiltWrap'),t=$('#tilt');
  const mv=e=>{const r=w.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;t.style.setProperty('--ry',(x*22).toFixed(1)+'deg');t.style.setProperty('--rx',(-y*18).toFixed(1)+'deg');t.style.setProperty('--mx',((x+.5)*100).toFixed(0)+'%');t.style.setProperty('--my',((y+.5)*100).toFixed(0)+'%')};
  w.addEventListener('pointermove',mv);w.addEventListener('pointerleave',()=>{t.style.setProperty('--rx','0deg');t.style.setProperty('--ry','0deg')});
}


/* ---------- render ---------- */
function go(r,sub){
  if(!ROUTES.includes(r))r='inicio';
  UI.route=r;UI.more=false;UI.bell=false;
  if(r==='market'&&sub)UI.mtab=sub;
  document.body.classList.remove('chat-open');
  try{history.replaceState(null,'','#'+r)}catch(e){}
  render();window.scrollTo(0,0);
}
function render(){
  $('#main').innerHTML=P[UI.route]();
  hdr();
  if(UI.route==='jogos'&&UI.game==='roleta'&&S.games.roleta.on)setRoulette(2*15+ORDER.indexOf(UI.rlHist[0]),false);
}
function refresh(id,fn){const el=$('#'+id);if(el)el.innerHTML=fn()}

/* ---------- auth ---------- */
function modal(html,cls=''){ $('#ov').innerHTML=`<div class="ov" data-act="close-bg"><div class="modal ${cls}" role="dialog" aria-modal="true"><button class="x" data-act="close" aria-label="Fechar">×</button>${html}</div></div>`}
function closeModal(){$('#ov').innerHTML=''}
function openAuth(mode){
  const reg=mode==='reg';
  modal(`<div class="eyebrow">${reg?'Registo':'Login'}</div><h2 style="margin:8px 0 18px">${reg?'Criar conta':'Entrar'}</h2>
  <form class="form" id="authForm" data-mode="${mode}">${reg?'<label>Nome de utilizador<input class="inp" id="aName" required maxlength="18" placeholder="ex.: tiago15"></label>':''}
  <label>Email<input class="inp" id="aMail" type="email" required placeholder="nome@exemplo.pt"></label><label>Palavra-passe<input class="inp" id="aPw" type="password" required minlength="4"></label>
  ${reg?'<label>Data de nascimento<input class="inp" id="aBirth" type="date" required></label><label class="chk" style="flex-direction:row"><input type="checkbox" id="aTerms" required> Confirmo que tenho 18 anos ou mais e aceito as regras do ff15.</label>':''}
  <div class="err" id="aErr"></div><button class="btn acc lg">${reg?`Criar conta e receber ◆ ${S.cfg.welcome}`:'Entrar'}</button>
  <p class="mut" style="text-align:center">${reg?'Já tens conta? <button type="button" class="link" data-act="auth:login">Entrar</button>':'Ainda não tens conta? <button type="button" class="link" data-act="auth:reg">Criar conta</button>'}</p></form>`);
}
function doAuth(f){
  const mode=f.dataset.mode,err=$('#aErr'),mail=$('#aMail').value.trim();
  if(mode==='reg'){
    const b=new Date($('#aBirth').value);
    if(isNaN(b)){err.textContent='Indica a data de nascimento.';return}
    const now=new Date();let age=now.getFullYear()-b.getFullYear();const m=now.getMonth()-b.getMonth();if(m<0||(m===0&&now.getDate()<b.getDate()))age--;
    if(age<18){err.textContent=`Tens ${Math.max(age,0)} anos. O ff15 é só para maiores de 18.`;return}
    const fresh=!S.acct;
    S.acct={name:$('#aName').value.trim()||'jogador',email:mail};S.role='player';
    if(fresh){tx('item','Bónus de boas-vindas',S.cfg.welcome);starter()}
    notify('Conta criada. Bem-vindo ao ff15!');toast(`Conta criada. Recebeste ◆ ${S.cfg.welcome}.`);
  }else{
    if(!S.acct){S.acct={name:mail.split('@')[0].slice(0,18)||'jogador',email:mail};tx('item','Bónus de boas-vindas',S.cfg.welcome)}
    S.role='player';toast('Sessão iniciada.');
  }
  save();closeModal();render();
}
function starter(){['Mochila Eastpak Padded','Casio F-91W','Porta-chaves Ferrari','Meias Nike','Cabo USB-C'].map(n=>mint(idOf(n))).filter(Boolean).forEach(i=>S.inv.push(i))}
function setRole(r){
  if(r!=='guest'&&!S.acct){S.acct={name:r==='admin'?'admin':'jogador_demo',email:r==='admin'?'admin@ff15.pt':'demo@ff15.pt'};tx('item','Bónus de boas-vindas',S.cfg.welcome);starter()}
  S.role=r;save();
  if(UI.route==='admin'&&r!=='admin')UI.route='inicio';
  render();toast(r==='guest'?'A ver como convidado':r==='admin'?'A ver como administrador':'A ver como jogador');
}

/* ---------- diário ---------- */
function claimDaily(){
  if(!need())return;if(!dailyReady())return toast('A recompensa ainda não está pronta.',1);
  S.streak=(Date.now()-S.lastDaily<2*DAY)?S.streak%7+1:1;
  const amt=Math.round(S.cfg.daily[S.streak-1]*vipOf(S.wag).mult);
  S.lastDaily=Date.now();tx('diario',`Recompensa diária · dia ${S.streak}`,amt);
  toast(`Recebeste ◆ ${amt} (dia ${S.streak} de 7)`);render();
}

/* ---------- cofres ---------- */
function openCase(id){
  if(!need()||UI.spinning)return;
  const cs=S.cases.find(c=>c.id===id);if(!cs)return;
  if(cs.free){if(!freeReady())return toast('A caixa grátis volta em '+cd(DAY-(Date.now()-S.lastFree)),1);S.lastFree=Date.now()}
  else{if(S.bal<cs.price)return toast(`Saldo insuficiente. Precisas de ◆ ${fmt(cs.price)}.`,1);tx('cofre','Abertura '+cs.name,-cs.price);S.wag+=cs.price}
  if(UI.route!=='cofres'||UI.cs!==id){UI.cs=id;go('cofres')}
  const win=mint(rollId(cs));
  const items=Array.from({length:60},(_,i)=>i===50?win:rollItem(cs));
  const reel=$('#reel'),btn=$('#openBtn');
  reel.style.transition='none';reel.style.transform='translateX(0)';reel.innerHTML=items.map(tileHTML).join('');
  const tw=reel.firstElementChild.getBoundingClientRect().width+8,cw=reel.parentElement.clientWidth;
  const off=50*tw+tw/2-cw/2+rand(-tw*.38,tw*.38),dur=UI.fast?1200:5600;
  UI.spinning=true;if(btn)btn.disabled=true;
  void reel.offsetWidth;
  reel.style.transition=`transform ${dur}ms cubic-bezier(.08,.72,.12,1)`;reel.style.transform=`translateX(${-off}px)`;
  setTimeout(()=>{
    UI.spinning=false;S.opened++;S.inv.push(win);
    const c=CAT[win.id];
    S.best=S.best&&val(S.best)>=val(win)?S.best:win;
    if(c.r>=3){FEED.unshift({u:S.acct.name,it:win,t:Date.now()});FEED.length=Math.min(FEED.length,14)}
    save();hdr();showWin(win,cs);
    const b=$('#openBtn');if(b){b.disabled=cs.free&&!freeReady();b.textContent=cs.free?(freeReady()?'Abrir grátis':'Disponível em '+cd(DAY)):`Abrir por ◆ ${fmt(cs.price)}`}
  },dur+150);
}
function showWin(it,cs){
  const c=CAT[it.id],v=val(it),sp=Math.round(v*S.cfg.sell/100);
  modal(`<div class="rays r${c.r}"></div><div class="win r${c.r}"><div class="eyebrow" style="color:var(--rc)">${RAR[c.r].n}${cs?' · '+esc(cs.name):''}</div>${card(it)}<h3>${esc(c.name)} #${it.s}</h3><p class="mono">És o ${it.s}º a abrir este objeto</p>
  <div class="row" style="justify-content:center"><button class="btn gold" data-act="close">Guardar no inventário</button><button class="btn ghost" data-act="qsell:${it.u}">Vender por ◆ ${fmt(sp)}</button></div>
  ${cs&&!cs.free?`<button class="link" data-act="again:${cs.id}">Abrir outro por ◆ ${fmt(cs.price)}</button>`:''}</div>`);
}
function quickSell(u){
  const i=S.inv.findIndex(x=>x.u===u);if(i<0)return;const it=S.inv[i],sp=Math.round(val(it)*S.cfg.sell/100);
  S.inv.splice(i,1);tx('item',`Venda instantânea · ${nm(it)}`,sp);toast(`Vendido por ◆ ${sp}`);closeModal();
  if(['perfil','market','carteira'].includes(UI.route))render();
}

/* ---------- jogos ---------- */
function readBet(){const el=$('#betIn');const b=Math.floor(+(el?el.value:UI.bet));UI.bet=b>0?b:UI.bet;return b}
function takeBet(game){
  if(!need())return 0;
  if(!S.games[game].on){toast('Jogo desligado pelo administrador.',1);return 0}
  const b=readBet();
  if(!(b>0))return toast('Indica um valor de aposta.',1),0;
  if(b>S.games[game].max)return toast(`A aposta máxima é ◆ ${fmt(S.games[game].max)}.`,1),0;
  if(b>S.bal)return toast('Saldo insuficiente.',1),0;
  tx('jogo',`Aposta ${game==='roleta'?'roleta':'coinflip'}`,-b);S.wag+=b;return b;
}
function setRoulette(idx,anim,dur){
  const tr=$('#rtrack');if(!tr)return;const cw=tr.parentElement.clientWidth,step=72;
  const off=idx*step+33-cw/2+(anim?rand(-26,26):0);
  tr.style.transition=anim?`transform ${dur}ms cubic-bezier(.1,.7,.12,1)`:'none';tr.style.transform=`translateX(${-off}px)`;
}
function spin(){
  if(UI.spinning)return;if(!need())return;
  if(!UI.rlBet)return toast('Escolhe vermelho, verde ou preto.',1);
  const b=takeBet('roleta');if(!b)return;
  const n=Math.floor(Math.random()*15),dur=UI.fast?1500:5200,bet=UI.rlBet;
  UI.spinning=true;const btn=$('#spinBtn');if(btn)btn.disabled=true;
  setRoulette(9*15+ORDER.indexOf(n),true,dur);
  setTimeout(()=>{
    UI.spinning=false;UI.rlHist.unshift(n);UI.rlHist.length=10;
    const c=rcol(n),win=c===bet,mult=c==='g'?14:2;
    if(win){tx('jogo',`Ganho roleta · ${n}`,b*mult);S.won+=b*mult-b;toast(`Saiu ${n}. Ganhaste ◆ ${fmt(b*mult)}!`)}else toast(`Saiu ${n}. Perdeste ◆ ${fmt(b)}.`,1);
    save();
    refresh('rhist',()=>`<span class="lbl" style="margin-right:4px">Últimos</span>`+UI.rlHist.map(x=>`<span class="c-${rcol(x)}">${x}</span>`).join(''));
    setRoulette(2*15+ORDER.indexOf(n),false);
    const bt=$('#spinBtn');if(bt)bt.disabled=false;
  },dur+120);
}
function flip(){
  if(UI.spinning)return;if(!need())return;
  const b=takeBet('coinflip');if(!b)return;
  const res=Math.random()<.5?'ff':'15',side=UI.cfSide;
  let t=UI.cfRot+1800;const face=r=>(Math.round(r/180)%2===0)?'ff':'15';if(face(t)!==res)t+=180;UI.cfRot=t;
  const coin=$('#coin');UI.spinning=true;const btn=$('#flipBtn');if(btn)btn.disabled=true;
  if(coin){coin.style.transitionDuration=UI.fast?'.8s':'2.4s';coin.style.transform=`rotateY(${t}deg)`}
  setTimeout(()=>{
    UI.spinning=false;
    if(res===side){tx('jogo','Ganho coinflip',b*2);S.won+=b;toast(`Saiu ${res}. Ganhaste ◆ ${fmt(b*2)}!`)}else toast(`Saiu ${res}. Perdeste ◆ ${fmt(b)}.`,1);
    save();const bt=$('#flipBtn');if(bt)bt.disabled=false;
  },(UI.fast?800:2400)+100);
}

/* ---------- market ---------- */
function myFee(){return Math.max(0,S.cfg.fee-vipOf(S.wag).disc)}
function buy(id){
  if(!need())return;const x=S.listings.find(l=>l.id===id);if(!x)return toast('Este anúncio já não existe.',1);
  if(S.bal<x.price)return toast('Saldo insuficiente.',1);
  const c=CAT[x.it.id];
  modal(`<h3 style="margin-bottom:14px">Confirmar compra</h3><div style="max-width:220px;margin:0 auto 16px">${card(x.it)}</div><p style="margin-bottom:18px;text-align:center">${esc(nm(x.it))} por <b>◆ ${fmt(x.price)}</b> a ${esc(x.seller)}.</p><div class="row" style="justify-content:center"><button class="btn gold" data-act="buyok:${x.id}">Comprar por ◆ ${fmt(x.price)}</button><button class="btn ghost" data-act="close">Cancelar</button></div>`);
}
function buyOk(id){
  const i=S.listings.findIndex(l=>l.id===id);if(i<0)return closeModal(),toast('Este anúncio já não existe.',1);
  const x=S.listings[i];if(S.bal<x.price)return toast('Saldo insuficiente.',1);
  S.listings.splice(i,1);S.listings.push(newListing());x.it.t=Date.now();S.inv.push(x.it);
  tx('market',`Compra · ${nm(x.it)}`,-x.price);
  closeModal();toast('Item comprado. Está no teu inventário.');refresh('mlist',mlistHTML);
}
function bid(id){
  if(!need())return;const x=S.listings.find(l=>l.id===id);if(!x)return;
  const nb=x.bids?Math.ceil(x.price*1.06)+1:x.price;
  if(S.bal<nb)return toast('Saldo insuficiente para licitar.',1);
  tx('market',`Lance · ${nm(x.it)}`,-nb);
  x.price=nb;x.bids++;x.top='me';if(x.ends-Date.now()<20e3)x.ends=Date.now()+20e3;
  save();toast(`Licitaste ◆ ${fmt(nb)}. As fichas voltam se fores ultrapassado.`);refresh('mlist',mlistHTML);
}
function sellForm(u){
  const it=S.inv.find(i=>i.u===u);if(!it)return;const v=val(it);
  modal(`<h3 style="margin-bottom:14px">Pôr à venda</h3><div style="max-width:220px;margin:0 auto 16px">${card(it)}</div>
  <form class="form" id="sellForm" data-u="${u}"><div class="seg" style="align-self:flex-start"><button type="button" class="on" data-act="stype:fixo" id="st-fixo">Preço fixo</button><button type="button" data-act="stype:leilao" id="st-leilao">Leilão</button></div>
  <label><span id="sPriceL">Preço ◆</span><input class="inp mono" id="sPrice" type="number" min="1" value="${v}" required></label>
  <label id="sDurW" hidden>Duração<select class="inp" id="sDur"><option value="2">2 minutos</option><option value="5" selected>5 minutos</option><option value="10">10 minutos</option></select></label>
  <p class="mut" id="sNet" style="font-size:14px"></p><button class="btn gold">Publicar anúncio</button></form>`);
  const upd=()=>{const p=+$('#sPrice').value||0;$('#sNet').textContent=`Valor de referência ◆ ${fmt(v)}. Recebes ◆ ${fmt(p*(1-myFee()/100))} depois da taxa de ${myFee()}%.`};
  $('#sPrice').addEventListener('input',upd);upd();
}
function doSell(f){
  const u=f.dataset.u,i=S.inv.findIndex(x=>x.u===u);if(i<0)return;
  const auc=$('#st-leilao').classList.contains('on'),p=Math.floor(+$('#sPrice').value);
  if(!(p>0))return;
  const it=S.inv.splice(i,1)[0];
  S.listings.push({id:'L'+(uc++).toString(36),it,seller:'me',type:auc?'leilao':'fixo',price:p,ends:Date.now()+(auc?(+$('#sDur').value)*60e3:DAY),bids:0,top:null});
  save();closeModal();toast(auc?'Leilão publicado.':'Anúncio publicado.');render();
}
function unlist(id){
  const i=S.listings.findIndex(l=>l.id===id&&l.seller==='me');if(i<0)return;
  const x=S.listings[i];if(x.type==='leilao'&&x.bids)return toast('Não podes retirar um leilão com lances.',1);
  S.listings.splice(i,1);S.inv.push(x.it);save();toast('Anúncio retirado. O item voltou ao inventário.');render();
}
function itemMenu(u){
  const it=S.inv.find(i=>i.u===u);if(!it)return;const c=CAT[it.id],sp=Math.round(val(it)*S.cfg.sell/100);
  modal(`<div class="win r${c.r}">${card(it)}<h3>${esc(c.name)} #${it.s}</h3><p class="mono mut">${it.s}º aberto de ${S.minted[it.id]||it.s} até agora · Caixa ${BOXES[c.box]}</p>
  <div class="row" style="justify-content:center"><button class="btn gold" data-act="qsell:${u}">Vender já por ◆ ${fmt(sp)}</button><button class="btn light" data-act="sell:${u}">Pôr no market</button><button class="btn ghost" data-act="wd:${u}">Levantar</button></div></div>`);
}

/* ---------- feed, chat ---------- */
const FEED=[];
function botPull(live){const users=S.users.filter(u=>!u.ban);if(!users.length)return null;const r=pickW([0,0,0,70,24,6]),c=pick(CAT.filter(x=>x.r===r));return {u:pick(users).n,it:live?mint(c.id):old(c.id),t:Date.now()}}
for(let i=0;i<10;i++){const p=botPull();if(!p)break;p.t=Date.now()-i*rand(20e3,70e3);FEED.push(p)}
const LINES={
  pt:['troco Jordan 1 por Yeezy, alguém?','saiu-me um Daytona na caixa rolex!!','alguém troca um Submariner por uma Birkin?','a caixa rolex hoje está a dar tudo','verde na roleta outra vez, inacreditável','quem vende Daytona? pago bem','subi para Ouro no VIP finalmente','boa sorte a todos no diário','só me saem Casios na caixa rolex','tenho uma Rimowa no market, preço justo','preto 5 vezes seguidas, vou no vermelho','já viram o SF90 #2/5 no market?','alguém tem o casaco da Scuderia?','dia 7 da sequência, ◆1000 no bolso'],
  en:['trading Jinx for Ahri','who has Bel\'Veth? paying well','anyone trading a Submariner?','just hit green x14','gl everyone on the daily','selling a Keepall, dm','ferrari case is hot today','low serial Daytona anyone?'],
  es:['¿alguien cambia un Rolex?','me salió una Birkin!!','suerte a todos','vendo Tissot PRX','el verde no sale nunca','¿quién tiene el Ferrari Roma?'],
  int:['gg','ff15 > all','green green green','who has the Birkin?','lol 3 keychains in a row','nice pull']
};
const ROOMS=[['pt','🇵🇹','Português'],['en','🇬🇧','English'],['es','🇪🇸','Español'],['int','🌐','Internacional']];
const CHAT={pt:[],en:[],es:[],int:[]};
function botMsg(room){
  const users=S.users.filter(u=>!u.ban);if(!users.length)return null;const u=pick(users).n,m={u,t:Date.now(),txt:pick(LINES[room])};
  if(Math.random()<.28){const r=pickW([0,0,30,40,22,8]);m.card={it:old(pick(CAT.filter(c=>c.r===r)).id),tag:Math.random()<.5?'A PROCURAR':'A TROCAR'}}
  return m;
}
for(const r in CHAT)for(let i=0;i<6;i++){const m=botMsg(r);if(!m)break;m.t=Date.now()-(6-i)*rand(30e3,90e3);CHAT[r].push(m)}
function msgHTML(m){
  const tm=new Date(m.t).toLocaleTimeString('pt-PT',{hour:'2-digit',minute:'2-digit'});
  let c='';if(m.card){const k=CAT[m.card.it.id],have=S.inv.some(i=>i.id===k.id);const tagc=m.card.tag==='A PROCURAR'?'#6fd3ff':'var(--gold)';
    c=`<div class="mcard r${k.r}"><div class="sw">${art(k.id)}</div><div style="min-width:0"><span class="lt" style="color:${tagc}">${m.card.tag}</span><b>${esc(nm(m.card.it))}</b><span class="mut" style="font-size:13px"><span class="rc">●</span> ${RAR[k.r].n} · ${have?'Já tens':'Não tens'}</span><div style="margin-top:8px"><button class="btn light sm" data-act="go:market">${m.card.tag==='A PROCURAR'?'Fazer oferta':'Ver no market'}</button></div></div></div>`}
  return `<div class="msg"><span class="a" style="background:${m.me?'var(--acc)':colOf(m.u)}">${esc(m.u[0].toUpperCase())}</span><div><span class="n">${esc(m.u)}</span>${m.adm?' <span class="tag" style="color:var(--acc)">admin</span>':''}<span class="tm">${tm}</span><div class="tx">${esc(m.txt)}</div>${c}</div></div>`;
}
function renderChat(){
  $('#rooms').innerHTML=ROOMS.map(([k,f,n])=>`<button class="${S.room===k?'on':''}" data-act="room:${k}"><span aria-hidden="true">${f}</span>${n}</button>`).join('');
  const box=$('#msgs');box.innerHTML=CHAT[S.room].length?CHAT[S.room].slice(-40).map(msgHTML).join(''):'<p class="mut" style="padding:20px;text-align:center">Ainda ninguém escreveu. Sê o primeiro.</p>';box.scrollTop=box.scrollHeight;
}
function pushMsg(room,m){if(!CHAT[room].length&&room===S.room)$('#msgs').innerHTML='';CHAT[room].push(m);if(CHAT[room].length>60)CHAT[room].shift();if(room===S.room){const box=$('#msgs'),near=box.scrollHeight-box.scrollTop-box.clientHeight<120;box.insertAdjacentHTML('beforeend',msgHTML(m));if(near||m.me)box.scrollTop=box.scrollHeight}}

/* ---------- eventos ---------- */
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-act]');
  if(!el){if(UI.more||UI.bell){UI.more=UI.bell=false;hdr()}return}
  const [a,b,c]=el.dataset.act.split(':');
  if(a!=='more'&&a!=='bell'&&(UI.more||UI.bell)){UI.more=UI.bell=false;hdr()}
  switch(a){
    case 'go':closeModal();go(b,c);break;
    case 'role':setRole(b);break;
    case 'more':UI.more=!UI.more;UI.bell=false;hdr();break;
    case 'bell':UI.bell=!UI.bell;UI.more=false;if(UI.bell)S.notifs.forEach(n=>n.read=true);save();hdr();break;
    case 'auth':openAuth(b);break;
    case 'logout':S.role='guest';save();UI.more=UI.bell=false;UI.route='inicio';closeModal();render();toast('Sessão terminada.');break;
    case 'close':closeModal();break;
    case 'close-bg':if(e.target===el)closeModal();break;
    case 'slide':UI.slide=+b;refreshHero();break;
    case 'daily':claimDaily();break;
    case 'free':openCase('diaria');break;
    case 'case':UI.cs=b;go('cofres');break;
    case 'open':openCase(b);break;
    case 'again':closeModal();openCase(b);break;
    case 'qsell':quickSell(b);break;
    case 'game':UI.game=b;go('jogos');break;
    case 'rl':UI.rlBet=b;document.querySelectorAll('.colbtn').forEach(x=>x.classList.toggle('on',x.dataset.act==='rl:'+b));{const s=$('#spinBtn');if(s&&logged())s.textContent='Girar a roleta'}break;
    case 'side':UI.cfSide=b;document.querySelectorAll('.sides .colbtn').forEach(x=>x.classList.toggle('on',x.dataset.act==='side:'+b));break;
    case 'bet':{let v=readBet()||0;if(b==='+10')v+=10;else if(b==='+100')v+=100;else if(b==='half')v=Math.max(1,Math.floor(v/2));else if(b==='dbl')v*=2;else if(b==='max')v=Math.min(Math.floor(S.bal),S.games[UI.game].max);UI.bet=Math.max(1,v);const i=$('#betIn');if(i)i.value=UI.bet;break}
    case 'spin':spin();break;
    case 'flip':flip();break;
    case 'mtab':UI.mtab=b;render();break;
    case 'fr':UI.f.r=+b;document.querySelectorAll('[data-act^="fr:"]').forEach(x=>x.classList.toggle('on',x.dataset.act==='fr:'+b));refresh('mlist',mlistHTML);break;
    case 'fnot':UI.f.notmine=!UI.f.notmine;el.classList.toggle('on',UI.f.notmine);refresh('mlist',mlistHTML);break;
    case 'buy':buy(b);break;
    case 'buyok':buyOk(b);break;
    case 'bid':bid(b);break;
    case 'sell':closeModal();sellForm(b);break;
    case 'stype':$('#st-fixo').classList.toggle('on',b==='fixo');$('#st-leilao').classList.toggle('on',b==='leilao');$('#sDurW').hidden=b!=='leilao';$('#sPriceL').textContent=b==='leilao'?'Lance inicial ◆':'Preço ◆';break;
    case 'unlist':unlist(b);break;
    case 'item':case 'view':closeModal();itemView(b);break;
    case 'lst':lstView(b);break;
    case 'mrange':UI.mrange=+b;document.querySelectorAll('#mrange button').forEach(x=>x.classList.toggle('on',x.dataset.act==='mrange:'+b));refresh('mchart',()=>chartHTML(UI.mview,UI.mrange));break;
    case 'tflip':el.classList.toggle('flipped');break;
    case 'cfr':UI.cf.r=+b;document.querySelectorAll('[data-act^="cfr:"]').forEach(x=>x.classList.toggle('on',x.dataset.act==='cfr:'+b));refresh('clist',()=>colListHTML());break;
    case 'cfind':closeModal();UI.cf={q:CAT[+b].name,r:-1,box:'',own:'todos',sort:'rar'};go('colecao');break;
    case 'mfind':closeModal();UI.f.q=CAT[+b].name;UI.f.r=-1;UI.f.type='';UI.f.min='';UI.f.max='';UI.f.notmine=false;UI.mtab=S.listings.some(l=>l.it.id===+b&&l.type==='leilao')&&!S.listings.some(l=>l.it.id===+b&&l.type==='fixo')?'leiloes':'comprar';go('market');break;
    case 'recycle':{if(!UI.confirmRecycle){UI.confirmRecycle=true;render();break}UI.confirmRecycle=false;const own={};S.inv.forEach(i=>(own[i.id]=own[i.id]||[]).push(i));let n=0,tot=0;Object.values(own).forEach(a=>a.sort((x,y)=>x.s-y.s).slice(1).forEach(i=>{n++;tot+=Math.round(val(i)*S.cfg.sell/100);S.inv.splice(S.inv.indexOf(i),1)}));if(n)tx('item',`Reciclagem de ${n} repetidos`,tot);toast(`Vendeste ${n} repetidos por ◆ ${fmt(tot)}.`);render();break}
    case 'dep':{const i=S.ext.findIndex(x=>x.u===b);if(i<0)break;const it=S.ext.splice(i,1)[0];it.t=Date.now();S.inv.push(it);tx('item',`Depósito · ${nm(it)}`,0);toast('Item depositado no ff15.');render();break}
    case 'wd':{const i=S.inv.findIndex(x=>x.u===b);if(i<0)break;const it=S.inv.splice(i,1)[0];S.ext.push(it);tx('item',`Levantamento · ${nm(it)}`,0);closeModal();toast('Item levantado para a conta externa.');render();break}
    case 'room':S.room=b;save();renderChat();break;
    case 'chat':{const open=b==='t'?!document.body.classList.contains('chat-open'):b==='1';document.body.classList.toggle('chat-open',open);if(open){const box=$('#msgs');box.scrollTop=box.scrollHeight}hdr();break}
    case 'atab':UI.atab=b;UI.confirmReset=false;render();break;
    case 'asave':{const cs=S.cases.find(x=>x.id===b);const o=RAR.map((_,i)=>+$(`#ao-${b}-${i}`).value||0);const s=o.reduce((x,y)=>x+y,0);if(Math.abs(s-100)>.001)return toast(`As probabilidades somam ${+s.toFixed(2)}%. Têm de somar 100%.`,1);cs.odds=o;if(!cs.free)cs.price=Math.max(0,Math.round(+$(`#ap-${b}`).value||0));save();toast(`${cs.name} atualizado.`);render();break}
    case 'isave':{const c=CAT[+b],v=Math.round(+$('#iv-'+b).value||0);if(v<1)return toast('O valor tem de ser maior que zero.',1);S.itemCfg[c.id]={v};applyItemCfg();save();toast(`${c.name} atualizado.`);render();break}
    case 'gtog':S.games[b].on=!S.games[b].on;save();render();toast(`${b==='roleta'?'Roleta':'Coinflip'} ${S.games[b].on?'ligado':'desligado'}.`);break;
    case 'gsave':S.games[b].max=Math.max(1,Math.round(+$('#gm-'+b).value||1));save();toast('Aposta máxima guardada.');break;
    case 'ubal':if(b==='me'){const v=Math.round(+$('#ub-me').value||0);tx('admin','Ajuste do administrador',v-S.bal)}else{S.users[+b].bal=Math.round(+$('#ub-'+b).value||0);save()}toast('Saldo atualizado.');render();break;
    case 'udel':{const u=S.users[+b];S.users.splice(+b,1);save();toast(`${u.n} removido.`);render();break}
    case 'uban':{const u=S.users[+b];u.ban=!u.ban;save();toast(`${u.n} ${u.ban?'banido':'reativado'}.`);render();break}
    case 'cfsave':S.cfg.fee=Math.max(0,+$('#cf-fee').value||0);S.cfg.sell=Math.min(100,Math.max(1,+$('#cf-sell').value||90));S.cfg.welcome=Math.max(0,Math.round(+$('#cf-wel').value||0));S.cfg.daily=S.cfg.daily.map((d,i)=>Math.max(0,Math.round(+$('#cf-d'+i).value||0)));save();toast('Configuração guardada.');break;
    case 'vipsave':{const nv=S.vip.map((l,i)=>({n:l.n,min:i?Math.max(0,Math.round(+$('#vm-'+i).value||0)):0,mult:Math.max(1,+$('#vx-'+i).value||1),disc:Math.max(0,+$('#vd-'+i).value||0)}));for(let i=1;i<nv.length;i++)if(nv[i].min<=nv[i-1].min)return toast('Cada nível tem de começar acima do anterior.',1);S.vip=nv;save();toast('Níveis VIP guardados.');render();break}
    case 'resettimers':S.lastDaily=0;S.lastFree=0;save();toast('Diário e caixa grátis disponíveis outra vez.');hdr();break;
    case 'resetall':if(!UI.confirmReset){UI.confirmReset=true;render();break}try{localStorage.removeItem(KEY)}catch(e){}S=DEF();applyItemCfg();UI.confirmReset=false;UI.route='inicio';render();renderChat();toast('Dados da demo apagados.');break;
  }
});
document.addEventListener('submit',e=>{
  e.preventDefault();const f=e.target;
  if(f.id==='authForm')doAuth(f);
  else if(f.id==='sellForm')doSell(f);
  else if(f.id==='supForm'){if(!$('#supMsg').value.trim())return;toast(`Pedido #${Math.floor(rand(1000,9999))} enviado. Respondemos em 24 horas.`);f.reset()}
  else if(f.id==='addUser'){const n=$('#au-n').value.trim();if(!n)return;if(S.users.some(u=>u.n.toLowerCase()===n.toLowerCase())){toast('Já existe um utilizador com esse nome.',1);return}S.users.push({n,bal:Math.max(0,Math.round(+$('#au-b').value||0)),wag:Math.max(0,Math.round(+$('#au-w').value||0)),items:0,ban:false});save();toast(`${n} adicionado.`);render()}
  else if(f.id==='chatForm'){const v=$('#chatIn').value.trim();if(!v)return;const name=logged()?S.acct.name:'convidado';pushMsg(S.room,{u:name,t:Date.now(),txt:v,me:1,adm:S.role==='admin'});$('#chatIn').value=''}
});
document.addEventListener('input',e=>{
  const t=e.target;
  if(t.id==='fq'){UI.f.q=t.value;refresh('mlist',mlistHTML)}
  else if(t.id==='cq'){UI.cf.q=t.value;refresh('clist',()=>colListHTML())}
  else if(t.id==='fmin'||t.id==='fmax'){UI.f[t.id.slice(1)]=t.value;refresh('mlist',mlistHTML)}
  else if(t.dataset.sum){const id=t.dataset.sum,o=RAR.map((_,i)=>+$(`#ao-${id}-${i}`).value||0),cs=S.cases.find(c=>c.id===id),p=cs.free?0:(+$(`#ap-${id}`).value||0);$('#as-'+id).innerHTML=sumHTML(o,p,cs)}
  else if(t.id==='betIn'){const v=Math.floor(+t.value);if(v>0)UI.bet=v}
});
document.addEventListener('change',e=>{
  const t=e.target;
  if(t.id==='ftype'){UI.f.type=t.value;refresh('mlist',mlistHTML)}
  else if(t.id==='cbox'||t.id==='cown'||t.id==='csort'){UI.cf[t.id.slice(1)]=t.value;refresh('clist',()=>colListHTML())}
  else if(t.id==='fsort'){UI.f.sort=t.value;refresh('mlist',mlistHTML)}
  else if(t.id==='fastChk')UI.fast=t.checked;
  else if(t.id==='txf'){UI.txf=t.value;render()}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeModal();document.body.classList.remove('chat-open');UI.more=UI.bell=false;hdr()}});
function refreshHero(){if(UI.route!=='inicio')return;const h=$('#hero');if(!h)return;const tmp=document.createElement('div');tmp.innerHTML=P.inicio();h.replaceWith(tmp.querySelector('#hero'))}

/* ---------- relógio ---------- */
const onlineN=()=>S.users.filter(u=>!u.ban).length+(logged()?1:0);let online=onlineN(),tickN=0;
setInterval(()=>{
  const now=Date.now();tickN++;
  document.querySelectorAll('[data-ends]').forEach(el=>{const ms=+el.dataset.ends-now;el.textContent=ms>0?cd(ms):'terminado'});
  document.querySelectorAll('[data-daily]').forEach(el=>{el.textContent=dailyReady()?'pronto':cd(DAY-(now-S.lastDaily))});
  if(tickN%5===0)document.querySelectorAll('[data-ago]').forEach(el=>el.textContent=ago(+el.dataset.ago));
  let changed=false,mineChanged=false;
  for(const x of S.listings.slice()){
    if(x.type==='leilao'&&x.ends>now&&x.seller!=='me'||x.type==='leilao'&&x.seller==='me'&&x.ends>now){
      if(Math.random()<(x.top==='me'?.012:.02)){
        const nb=x.bids?Math.ceil(x.price*1.06)+1:x.price;
        if(x.top==='me'){tx('market',`Lance devolvido · ${CAT[x.it.id].name}`,x.price);notify(`Foste ultrapassado no leilão de ${nm(x.it)}.`);toast('Foste ultrapassado num leilão. As fichas voltaram.',1)}
        x.price=nb;x.bids++;x.top=pick(sellers());changed=true;if(x.seller==='me')mineChanged=true;
      }
    }
    if(x.seller==='me'&&x.type==='fixo'&&Math.random()<(x.price<=val(x.it)*1.25?.035:.004)){
      const net=Math.round(x.price*(1-myFee()/100));S.listings.splice(S.listings.indexOf(x),1);
      tx('market',`Venda · ${nm(x.it)}`,net);notify(`Vendeste ${nm(x.it)} por ◆ ${fmt(x.price)}.`);toast(`Vendeste um item por ◆ ${fmt(x.price)}`);changed=mineChanged=true;continue;
    }
    if(x.ends<=now){
      S.listings.splice(S.listings.indexOf(x),1);changed=true;
      if(x.type==='leilao'&&x.top==='me'){x.it.t=Date.now();S.inv.push(x.it);tx('item',`Leilão ganho · ${nm(x.it)}`,0);notify(`Ganhaste o leilão de ${nm(x.it)}.`);toast('Ganhaste um leilão!')}
      if(x.seller==='me'){mineChanged=true;if(x.type==='leilao'&&x.bids){const net=Math.round(x.price*(1-myFee()/100));tx('market',`Leilão vendido · ${CAT[x.it.id].name}`,net);notify(`O teu leilão terminou: ◆ ${fmt(x.price)}.`)}else{S.inv.push(x.it);notify(`O teu anúncio de ${CAT[x.it.id].name} terminou sem venda.`)}}
      else S.listings.push(newListing());
    }
  }
  if(changed){save();if(UI.route==='market'&&!UI.spinning){if(mineChanged&&UI.mtab==='vender')render();else if(document.activeElement?.closest?.('#mlist')==null)refresh('mlist',mlistHTML)}if(UI.route==='inicio')refresh('endl',endingHTML)}
},1000);
setInterval(()=>{
  const p=botPull(true);if(!p)return;save();FEED.unshift(p);FEED.length=Math.min(FEED.length,14);
  const box=$('#pulls');if(box){box.insertAdjacentHTML('afterbegin',pullHTML(p));while(box.children.length>14)box.lastElementChild.remove()}
},5200);
setInterval(()=>{
  const room=Math.random()<.7?S.room:pick(Object.keys(CHAT)),m=botMsg(room);if(m)pushMsg(room,m);
  online=onlineN();$('#online').textContent=online;document.querySelectorAll('[data-online]').forEach(el=>el.textContent=online);document.querySelectorAll('[data-onlinelbl]').forEach(el=>el.textContent=online===1?'jogador online':'jogadores online');
},6500);
setInterval(()=>{if(UI.route==='inicio'&&!$('#ov').innerHTML&&!document.querySelector('.hero:hover')){UI.slide=(UI.slide+1)%2;refreshHero()}},9000);
window.addEventListener('resize',()=>{if(UI.route==='jogos'&&UI.game==='roleta'&&!UI.spinning)setRoulette(2*15+ORDER.indexOf(UI.rlHist[0]),false)});

if(location.hash==='#admin'&&S.role!=='admin')setRole('admin');
render();renderChat();
})();
