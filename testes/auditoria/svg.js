// O SVG sai igual à tela, ou avisa o nome do que ficou de fora.
// Roda dentro do motor (via __ev) e devolve a lista do que saiu errado. Vazia = tudo certo.
(async()=>{const ras=async s=>{const im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s.replace(/width="\d+" height="\d+"/,'width="270" height="338"'));await im.decode();_c.width=160;_c.height=Math.round(160*H/W);const g=_c.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0,_c.width,_c.height);return g.getImageData(0,0,_c.width,_c.height).data};
const cmp=async(n,ls)=>{reset(ls);const a=dr(.2);const s=svgString({paper:true});const b=await ras(s.svg);const d=df(a,b);if(d>2.6&&!s.note)bad('SVG DIFERENTE SEM AVISO',n,d);if(d<1.2&&s.note&&!/desfoque|retícula/.test(n))bad('AVISO À TOA',n,s.note)};
const C=(els,p={})=>{const L=mkLayer('conteúdo',p);L.els.push(...els);return L};const R=(p={},t='retângulo',x={})=>{const e=mkEl(t,250,350,420,380,{cor:'2',...p},x);return e};
await cmp('ret',[C([R()])]);await cmp('ret giro skew',[C([R({},'retângulo',{rot:20,skx:15,sky:5})])]);await cmp('elipse contorno traço',[C([R({contorno:14,corContorno:'4',cTraco:30,cAnda:1},'elipse')])]);await cmp('arred opac',[C([R({arred:.5,opac:.5})])]);
await cmp('linear',[C([R({preencher:'gradiente',gcores:['1','4','2'],gradAng:30})])]);await cmp('radial',[C([R({preencher:'gradiente',gtipo:'radial',gcores:['1','4']})])]);
await cmp('linha',[C([R({},'linha')])]);await cmp('mov',[C([R({oscX:100,girar:1,pulsar:.3})])]);
for(const a of['grade','radial','linear','espalhado']){const e=R({arranjo:a,cvoltas:1,cwy:40,cwesc:.3,cwrot:20,ccols:3,crows:3,cqtd:7,craio:200,cdx:90,cdy:70,cfade:.3});e.w=90;e.h=60;delete e.off.Clonador;await cmp('clone '+a,[C([e])])}
for(const b of BLENDS)await cmp('blend '+b,[C([R({cor:'3'},'elipse')]),C([(()=>{const e=R({cor:'2'});e.x=400;e.y=500;return e})()],{blend:b})]);
await cmp('tinta',[C([R()],{tmodo:'tinta',ink:4})]);await cmp('mapa',[C([R()],{tmodo:'mapa de cores',mapa:['1','5']})]);await cmp('opac camada',[C([R()],{opac:.4})]);
await cmp('clip',[C([R({},'elipse')]),C([(()=>{const e=R({cor:'3'});e.x=400;return e})()],{clip:true})]);
{const m=C([R({},'elipse')]);const t=C([(()=>{const e=R({cor:'3'});e.x=400;return e})()]);t.p.mask=m.id;await cmp('mask',[m,t]);t.p.maskInv=true;await cmp('mask inv',[m,t])}
for(const t of [{dzoom:.6},{skx:.4,sky:.2,drot:40,dzoom:.8},{drotv:1},{sim:'espelho Y'},{sim:'quatro'},{sim:'caleidoscópio',lados:5,drot:20},{repetir:2,drot:25,dzoom:.7},{repetir:3,sim:'quatro',drot:15}])await cmp(JSON.stringify(t),[C([R({arred:.3},'retângulo',{x:600,y:250})],t)]);
{const m=C([R()],{drot:30,repetir:2});m.on=false;const t=C([mkEl('retângulo',0,0,1080,1350,{cor:'3'})]);t.p.mask=m.id;await cmp('máscara transformada',[m,t])}
await cmp('transformar',[C([R()],{dzoom:1.5,drot:30})]);await cmp('desfoque',[C([R()],{blur:20})]);await cmp('simetria',[C([R()],{sim:'espelho X'})]);await cmp('retícula',[C([R()],{ret:'pontos',celula:30})]);await cmp('repetir',[C([R()],{repetir:3})]);await cmp('inverter',[C([R()],{inverter:true})]);
await cmp('contorno gradiente',[C([R({preencher:'nenhum',contorno:20,corContorno:'2'})])]);
for(const m of Object.keys(GMODS))if(m!=='emoji'&&m!=='ascii')await cmp('grade '+m,[C([R({cor:'3'},'elipse')]),C([mkEl('grade',100,100,880,1100,{cor:'4',gCols:20,gMod:m})])]);
const ok=[];return R0.filter(x=>!ok.some(r=>r.test(x)))})()
