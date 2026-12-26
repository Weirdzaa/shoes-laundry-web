const $=i=>document.getElementById(i), rp=n=>'Rp'+n.toLocaleString('id-ID');
let cart={};
function el(tag,text,cls){const e=document.createElement(tag);if(text!=null)e.textContent=text;if(cls)e.className=cls;return e}
function btn(text,fn,cls='btn ghost'){const b=el('button',text,cls);b.type='button';b.onclick=fn;return b}
function pic(x){if(!IMG[x.img])return el('div',x.n,'pic none');const m=el('img',null,'pic');m.src=IMG[x.img];m.alt=x.n;return m}
const promoOn=()=>new Date()<new Date(2027,0,1);
function saving(){const d=items.find(x=>x.id===2),q=cart[2]||0;if(!d||!promoOn())return 0;const best=[0];for(let i=1;i<=q;i++)best[i]=Math.min(best[i-1]+d.h,...[[2,45000],[3,65000],[4,85000]].filter(b=>b[0]<=i).map(b=>best[i-b[0]]+b[1]));return q*d.h-best[q]}
function order(){return ['Halo MaisonSole, saya ingin memesan:',...items.filter(x=>cart[x.id]).map(x=>`${cart[x.id]} pasang ${x.n}: ${rp(x.h*cart[x.id])}`),...(saving()?['Hemat bundling: -'+rp(saving())]:[]),'Total: '+rp(total())].join('\n')}
const PAGES=(()=>{const svc=(id,kat,note)=>()=>{const x=items.find(i=>i.id===id);return `<small>${kat}</small><img src="${IMG[x.img]}" alt="${x.n}"><h3>${x.n}</h3><p>${x.d} ${note}</p><b>${rp(x.h)}<i> / pasang</i></b><button type="button" class="add" data-id="${id}">Tambahkan</button>`};
return [
()=>`<div class="cv"><small>Katalog layanan ${new Date().getFullYear()}</small><h2><span class="wm"><i>Maison</i><b>Sole.</b></span></h2><img src="${IMG.clean}" alt=""><p>Scroll To Open</p></div>`,
()=>`<small>Cara memesan</small><h3>Gratis antar jemput</h3><ol><li>Pilih layanan di halaman katalog.</li><li>Cek estimasi di bawah buku.</li><li>Kirim pesanan lewat WhatsApp.</li><li>Sepatu kami jemput, rawat, lalu antar kembali.</li></ol><p>WhatsApp<br>+62 882-1804-2768</p><p>Isi katalog: Fast Clean, Deep Clean, Big Shoes, Kids Shoes, Whitening, Unyellowing, dan Bundling.</p>`,
svc(1,'Cuci sepatu','Pilihan ringkas untuk noda harian.'),
svc(2,'Cuci sepatu','Termasuk bagian dalam sepatu.'),
svc(3,'Cuci sepatu','Untuk ukuran dan bahan yang lebih berat.'),
svc(4,'Cuci sepatu','Untuk sepatu si kecil.'),
svc(5,'Treatment','Mengembalikan tampilan upper yang kusam.'),
svc(6,'Treatment','Untuk sol tengah yang menguning.'),
()=>`<small>Bundling</small><h3>Makin banyak, makin hemat</h3>${promoOn()?[[2,45000,5000],[3,65000,10000],[4,85000,15000]].map(([n,h,o])=>`<div class="pk"><span><strong>${n} pasang</strong><br>Hemat ${rp(o)}</span><b>${rp(h)}</b><button type="button" class="add" data-pack="${n}">Pilih</button></div>`).join('')+'<p>Untuk layanan Deep Clean. Berlaku sampai akhir tahun.</p>':'<p>Promo bundling sudah berakhir.</p>'}`
]})();
let sheets=[],mob=null;
function build(){const m=innerWidth<760;if(m===mob)return;mob=m;const bk=$('book');bk.innerHTML='';sheets=[];
 const step=m?1:2;for(let i=0;i<PAGES.length;i+=step){const s=el('div',null,'sheet'),f=el('div',null,'face front'),b=el('div',null,'face back');f.innerHTML=PAGES[i]();if(!m&&PAGES[i+1])b.innerHTML=PAGES[i+1]();if(i===0)f.classList.add('cover');s.append(f,b);bk.append(s);sheets.push(s)}
 $('buku').style.height=(sheets.length*(m?70:95)+60)+'vh';draw()}
function flip(){const r=$('buku').getBoundingClientRect(),n=sheets.length,q=clamp((64-r.top)/(r.height-innerHeight+64||1)/.94)*(n-1);
 let open=0;sheets.forEach((s,i)=>{let a=clamp((q-i-.12)/.76);a=a*a*(3-2*a);if(calm)a=a>.5?1:0;if(!i)open=a;
  s.style.transform=`rotateY(${-180*a}deg)`;s.style.zIndex=a>.5?i+1:n-i+1;s.style.opacity=mob&&a>.9?(1-a)*10:1;
  s.children[0].inert=!(a<.5&&(i===0||q>i-.5));s.children[1].inert=!(a>.5&&q<i+1.5)});
 $('book').style.transform=mob?'none':`translateX(${-25*(1-open)}%)`;
 $('pg').textContent=Math.round(q)===0?'Sampul':'Buka '+Math.round(q)+' dari '+(n-1)}
function draw(){
 document.querySelectorAll('.add[data-id]').forEach(n=>{const q=cart[n.dataset.id];n.textContent=q?'Tambah lagi ('+q+')':'Tambahkan'});
 const num=Object.values(cart).reduce((t,q)=>t+q,0);$('mini').textContent=num?num+' pasang · '+rp(total()):'Estimasi kosong';
 const chosen=items.filter(x=>cart[x.id]);
 $('cart').replaceChildren(...chosen.map(x=>{const r=el('div',null,'line'),n=el('span'),q=el('span',null,'qty');n.append(el('strong',x.n),el('small',cart[x.id]+' pasang × '+rp(x.h)));q.append(btn('−',()=>{if(!--cart[x.id])delete cart[x.id];draw()},'q'),' '+cart[x.id]+' ',btn('+',()=>{cart[x.id]++;draw()},'q'));r.append(n,q,el('b',rp(x.h*cart[x.id])));return r}));
 const row=(a,b,c)=>{const r=el('div',null,'sumrow '+(c||''));r.append(el('span',a),el('span',b));$('cart').append(r)};
 if(chosen.length){row('Subtotal',rp(total()+saving()),'first');if(saving())row('Potongan bundling Deep Clean','−'+rp(saving()),'off');row('Antar jemput','Gratis');row('Total bayar',rp(total()),'grand')}
 else $('cart').append(el('p','Belum ada layanan dipilih.'));
 $('wa').hidden=!chosen.length;$('wa').href='https://wa.me/6288218042768?text='+encodeURIComponent(order());$('promo').hidden=!promoOn();
}
const total=()=>items.reduce((t,x)=>t+x.h*(cart[x.id]||0),0)-saving();
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches, clamp=v=>Math.min(1,Math.max(0,v));
function scroll(){if($('home').hidden)return;
 const rb=$('rinse'),rq=calm?1:clamp(scrollY/(rb.offsetHeight-innerHeight+64||1));flow=clamp((rq-.1)/.72);
 const st0=flow<=0?0:flow<.45?1:flow<1?2:3;if(st0!==stage){stage=st0;$('rh').textContent=RINSE[st0][0]}
 
 $('word').style.backgroundPosition=`${calm?50:clamp(scrollY/innerHeight)*100}% 55%`;
 const r=$('wash').getBoundingClientRect(),p=calm?.5:clamp((64-r.top)/(r.height-innerHeight+64||1)),w=clamp((p-.14)/.68)*100;
 $('pd').style.clipPath=`inset(0 0 0 ${w}%)`;$('pc').style.clipPath=`inset(0 ${100-w}% 0 0)`;$('line').style.left=w+'%';$('line').style.opacity=w>0&&w<100?1:0;
 const st=w<=0?0:w<50?1:w<100?2:3;document.querySelectorAll('#wash .cap').forEach((c,i)=>c.classList.toggle('on',i===st));
 const t=$('trip').getBoundingClientRect(),k=calm?0:clamp(-t.top/(t.height-innerHeight||1));$('track').style.transform=`translateX(${-k*Math.max(0,$('track').scrollWidth-$('track').parentElement.clientWidth*.88)}px)`}
function calc(){const q=+$('pair').value,d=items.find(x=>x.id===2);if(!d){$('calc').hidden=true;return}
 const old=cart[2];cart[2]=q;const off=saving();if(old)cart[2]=old;else delete cart[2];
 $('sum').textContent=q+' pasang · '+rp(q*d.h-off);$('hemat').textContent=off?'Anda hemat '+rp(off)+'.':'Harga normal.';$('calc').hidden=!promoOn()}
$('pair').oninput=calc;$('pd').src=IMG.dirty;$('wclean').src=IMG.sclean;$('grime').src=IMG.sdirty;
const RINSE=[['Sepatu kotor? Biar kami yang urus.','Gulir untuk mulai membilas.'],['Air mulai mengangkat debu.','Noda di permukaan dilunakkan lebih dulu.'],['Kotoran luruh sedikit demi sedikit.','Dibersihkan bertahap sesuai bahan sepatu.'],['Sepatu kembali segar, Anda tidak perlu keluar rumah.','Gratis antar jemput. Mulai Rp15.000.']];
let flow=0,stage=-1;const wc=$('water'),gl=wc.getContext('webgl',{premultipliedAlpha:true});
const FS=`precision highp float;uniform vec2 S;uniform float T,F,P,A,D;
float h21(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.55);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+1.),f.x),f.y);}
float front(float x){return F+9.*sin(x*.031+T*1.3)+6.*sin(x*.073-T*2.1)+18.*pow(max(0.,sin(x*.045+1.7)),6.);}
float water(vec2 p){
 float fy=P+front(p.x),h=0.,n=max(3.,floor(S.x/170.));
 for(float i=0.;i<9.;i++){if(i>=n)break;
  float cx=(i+.5)/n*S.x+(h21(vec2(i,1.))-.5)*50.+sin(p.y*.018-T*4.+i*2.)*4.+(ns(vec2(p.y*.01-T*2.,i))-.5)*10.;
  float r=(6.+10.*h21(vec2(i,3.)))*D*(.65+.7*ns(vec2(p.y*.028-T*7.,i*9.)))*(1.+.5*smoothstep(fy-70.,fy+30.,p.y));
  float dx=(p.x-cx)/r;h+=sqrt(max(0.,1.-dx*dx))*(1.-smoothstep(fy-35.,fy+40.,p.y))*smoothstep(0.,P*.9,p.y);}
 for(float i=0.;i<36.;i++){float k=fract(T*(.7+.5*h21(vec2(i,5.)))+h21(vec2(i,7.)));
  float x=h21(vec2(i,11.))*S.x,r=(2.2+4.*h21(vec2(i,13.)))*D*(1.-k*.45);
  vec2 d=p-vec2(x,P+front(x)+k*k*P*1.3);d.y/=d.y<0.?1.+3.*k:1.;
  float q=1.-dot(d,d)/(r*r);h+=sqrt(max(0.,q));}
 return h;}
void main(){vec2 p=vec2(gl_FragCoord.x,S.y*A-gl_FragCoord.y)/A;
 float h=water(p);float a=smoothstep(.02,.45,h)*smoothstep(0.,40.,p.x)*smoothstep(0.,40.,S.x-p.x);if(a<=0.){gl_FragColor=vec4(0);return;}
 vec3 N=normalize(vec3((water(p-vec2(1.5,0))-water(p+vec2(1.5,0)))*2.2,(water(p-vec2(0,1.5))-water(p+vec2(0,1.5)))*2.2,1.));
 float rim=pow(1.-N.z,1.3),spec=pow(max(0.,dot(N,normalize(vec3(-.55,-.5,.65)))),28.),back=pow(max(0.,dot(N,normalize(vec3(.6,.4,.55)))),10.);
 vec3 c=mix(vec3(.45,.62,.72),vec3(.85,.95,1.),rim)+spec+back*.35;
 float o=clamp(.24+rim*.7+spec+back*.3,0.,.95)*a;gl_FragColor=vec4(min(c,1.)*o,o);}`;
let U;if(gl){const pr=gl.createProgram();[[35633,'attribute vec2 v;void main(){gl_Position=vec4(v,0,1);}'],[35632,FS]].forEach(([t,src])=>{const sh=gl.createShader(t);gl.shaderSource(sh,src);gl.compileShader(sh);if(!gl.getShaderParameter(sh,35713))console.error(gl.getShaderInfoLog(sh));gl.attachShader(pr,sh)});
 gl.linkProgram(pr);gl.useProgram(pr);gl.bindBuffer(34962,gl.createBuffer());gl.bufferData(34962,new Float32Array([-1,-1,3,-1,-1,3]),35044);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,5126,false,0,0);
 U=Object.fromEntries(['S','T','F','P','A','D'].map(n=>[n,gl.getUniformLocation(pr,n)]))}
function water(t){requestAnimationFrame(water);const el=$('word');if($('home').hidden||!el.offsetHeight)return;
 const w=el.offsetWidth,h=el.offsetHeight,pad=Math.round(innerHeight*.18),H=h+pad*2,r=Math.min(devicePixelRatio||1,1.5),T=(t/1000)%1000;
 if(wc.width!==Math.round(w*r)||wc.height!==Math.round(H*r)){wc.width=Math.round(w*r);wc.height=Math.round(H*r);wc.style.height=H+'px';wc.style.top=-pad+'px'}
 const F=-30+flow*(h+55),front=x=>F+9*Math.sin(x*.031+T*1.3)+6*Math.sin(x*.073-T*2.1)+18*Math.pow(Math.max(0,Math.sin(x*.045+1.7)),6);
 const soft=`linear-gradient(to bottom,transparent ${F-28}px,#000 ${F+34}px)`;$('grime').style.webkitMaskImage=$('grime').style.maskImage=flow>=1?'linear-gradient(transparent,transparent)':flow<=0?'none':soft;
 wc.style.opacity=calm?0:Math.min(1,flow*12,(1-flow)*8);
 if(!gl||calm||flow<=0||flow>=1)return;
 gl.viewport(0,0,wc.width,wc.height);gl.uniform2f(U.S,w,H);gl.uniform1f(U.T,T);gl.uniform1f(U.F,F);gl.uniform1f(U.P,pad);gl.uniform1f(U.A,wc.width/w);gl.uniform1f(U.D,w<500?.6:1);
 gl.drawArrays(4,0,3)}
requestAnimationFrame(water);$('pc').src=IMG.clean;
function story(){const words=document.querySelectorAll('#kisah .w'),h=$('kisah').getBoundingClientRect(),end=innerHeight+scrollY>=document.documentElement.scrollHeight-4;
 const q=calm||end?1:clamp((innerHeight*.85-h.top)/(innerHeight*.45));words.forEach((w,i)=>w.classList.toggle('lit',q>(i+.5)/words.length));
 const box=$('jahit'),r=box.getBoundingClientRect(),stop=box.querySelector('.tag').offsetTop+4,tip=calm||end?stop:Math.min(stop,Math.max(0,innerHeight*.7-r.top));
 $('stitch').style.height=tip+'px';$('jarum').style.top=tip+'px';$('jarum').style.opacity=tip>0&&tip<stop?1:0;
 box.querySelectorAll('.patch').forEach(c=>c.classList.toggle('seen',tip>=Math.min(stop,c.offsetTop+30)))}
function spy(){let id='home';['katalog','about'].forEach(k=>{if($(k).getBoundingClientRect().top<innerHeight*.45)id=k});
 if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)id='about';
 document.querySelectorAll('nav a').forEach(a=>a.hash==='#'+id?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))}
addEventListener('scroll',()=>{scroll();flip();spy();story()},{passive:true});addEventListener('resize',()=>{build();flip();scroll();spy();story()});
$('book').onclick=e=>{const n=e.target.closest('.add');if(!n)return;const d=n.dataset;if(d.pack)cart[2]=+d.pack;else cart[d.id]=(cart[d.id]||0)+1;draw();if(d.pack){n.textContent='Terpilih';setTimeout(()=>n.textContent='Pilih',1200)}};
build();flip();calc();scroll();spy();story();
