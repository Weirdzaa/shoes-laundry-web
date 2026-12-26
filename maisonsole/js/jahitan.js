(function(){
const sec=document.querySelector('.close'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const tile=document.createElement('canvas');tile.width=tile.height=180;const t=tile.getContext('2d');t.fillStyle='#95d867';t.fillRect(0,0,180,180);
for(let i=0;i<9000;i++){t.fillStyle=Math.random()<.5?'rgba(255,255,255,.13)':'rgba(30,80,20,.14)';t.fillRect(Math.random()*180,Math.random()*180,1+Math.random()*2,1)}
sec.style.backgroundImage=`url(${tile.toDataURL()})`;
const seams=['top','bot'].map(k=>{const c=document.createElement('canvas');c.className='seam '+k;c.setAttribute('aria-hidden','true');sec.append(c);return c});
function draw(c){const w=c.clientWidth,H=90,r=Math.min(devicePixelRatio||1,2);if(!w)return;
 const box=c.getBoundingClientRect(),p=calm?1:Math.min(1,Math.max(0,(innerHeight-box.top)/(innerHeight*.6)));
 c.width=w*r;c.height=H*r;const g=c.getContext('2d');g.scale(r,r);
 const y=x=>34+Math.sin(x/90)*7+Math.sin(x/37)*2;
 const path=o=>{g.beginPath();for(let x=-20;x<=w+20;x+=6)g.lineTo(x,y(x)+o)};
 path(0);g.lineTo(w+20,H);g.lineTo(-20,H);g.closePath();g.save();g.shadowColor='#0009';g.shadowBlur=18;g.shadowOffsetY=-6;g.fillStyle=g.createPattern(tile,'repeat');g.fill();g.restore();
 path(2);g.strokeStyle='#d9ffc0';g.lineWidth=2.5;g.stroke();path(7);g.strokeStyle='#4f8f36';g.lineWidth=2;g.stroke();
 const end=p*(w+30);
 [[18,'#ffffff'],[34,'#14234a']].forEach(([o,col])=>{for(let x=6;x<w;x+=26){const a=[x,y(x)+o+2],b=[x+17,y(x+17)+o-2];
  g.fillStyle='#2d5a1e';[a,b].forEach(q=>{g.beginPath();g.arc(q[0],q[1],2.6,0,7);g.fill()});
  if(x>end)continue;g.lineCap='round';
  g.strokeStyle='#0005';g.lineWidth=5;g.beginPath();g.moveTo(a[0],a[1]+2.5);g.lineTo(b[0],b[1]+2.5);g.stroke();
  g.strokeStyle=col;g.lineWidth=4.5;g.beginPath();g.moveTo(...a);g.lineTo(...b);g.stroke();
  g.strokeStyle='#ffffff66';g.lineWidth=1;g.beginPath();g.moveTo(a[0]+2,a[1]-1);g.lineTo(b[0]-2,b[1]-1);g.stroke()}});
 if(p>0&&p<1){const x=end,n=y(x)+18;g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.moveTo(x-8,n);g.bezierCurveTo(x+10,n+34,x+34,n-44,x+44,n-12);g.stroke();
  g.save();g.translate(x+44,n-10);g.rotate(.6);g.shadowColor='#0008';g.shadowBlur=8;const m=g.createLinearGradient(-4,0,4,0);m.addColorStop(0,'#8d97a8');m.addColorStop(.5,'#fff');m.addColorStop(1,'#77808f');
  g.fillStyle=m;g.beginPath();g.moveTo(0,34);g.quadraticCurveTo(-5,0,-3.5,-16);g.arc(0,-16,3.5,Math.PI,0);g.quadraticCurveTo(5,0,0,34);g.fill();g.fillStyle='#14234a';g.beginPath();g.ellipse(0,-12,1.2,5,0,0,7);g.fill();g.restore()}}
const all=()=>seams.forEach(draw);
addEventListener('scroll',all,{passive:true});addEventListener('resize',all);all();
})();
