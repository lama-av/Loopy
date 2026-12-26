// Elementos: preenchimento, contorno, texto, movimento, relações, clonador e lente.
// Roda dentro do motor (via __ev) e devolve a lista do que saiu errado. Vazia = tudo certo.
(()=>{const base=(p={},t='retângulo',x={})=>{const L=mkLayer('conteúdo');const e=mkEl(t,250,350,420,380,{cor:'2',...p},x);for(const s of ESECS)if(s.offDef&&!x.on?.includes(s.n))e.off[s.n]=true;const alvo=mkEl('elipse',700,200,120,120,{cor:'3'});L.els.push(alvo,e);reset([L]);return[e,alvo,L]};
const test=(nome,mk,secs)=>{let [e,alvo]=mk();loopT(nome);const b0=dr(.2);if(flat(b0))bad('CHAPADO',nome);
 for(const s of ESECS){if(!secs.includes(s.n)||(s.cond&&!s.cond(e.p)))continue;for(const d of s.defs){if(!('v'in d)||(d.show&&!d.show(e.p)))continue;const cur=e.p[d.k];const dd=typeof d.o==='function'?{...d,o:d.o(e.p)}:d;let ok=0,z=[];for(const v of vals(dd,cur)){e.p[d.k]=v;const x=dr(.2);if(df(b0,x)>=.01)ok++;else z.push(v);if(/loop/.test(d.l)||/oltas/.test(d.k))loopT(nome+' '+d.k+'='+v)}e.p[d.k]=cur;if(vals(dd,cur).length&&(!ok||(d.t==='select'&&z.length)))bad('SEM EFEITO',nome,d.k,cur+'→'+z)}}
 if(df(b0,dr(.2))>.01)bad('NÃO VOLTA',nome)};
const T=(p,x,t)=>()=>base(p,t,x);
test('retângulo',T({contorno:14,corContorno:'4',cTraco:30,cAnda:1}),['Preenchimento','Contorno']);
test('gradiente linear',T({preencher:'gradiente',gcores:['1','4']}),['Preenchimento']);test('gradiente radial',T({preencher:'gradiente',gtipo:'radial',gcores:['1','4']}),['Preenchimento']);
test('texto caixa',T({text:'Olá Tubo',cor:'1'},{},'texto'),['Texto','Preenchimento']);test('texto fixo',T({text:'Olá Tubo\nABC',modo:'fixo'},{},'texto'),['Texto']);
test('texto mov',T({text:'Olá Tubo AB',modo:'fixo',fxVoltas:1,fxY:60,fxRot:10,fxEsc:.3},{},'texto'),['Texto em movimento']);
test('movimento',T({oscX:100,oscY:40,pulsar:.3,girar:1}),['Movimento em loop']);
test('apontar',()=>{const r=base();r[0].p.mira=r[1].id;r[0].p.distEsc=1;return r},['Relações']);
test('atraído',()=>{const r=base();r[0].p.atrai=r[1].id;return r},['Relações']);
for(const a of['grade','radial','linear','espalhado'])test('clonador '+a,()=>{const r=base({arranjo:a,cvoltas:1,cwy:40,cwesc:.3,cwrot:20,ccols:3,crows:3,cqtd:7,craio:200,cdx:90,cdy:70});r[0].w=90;r[0].h=60;delete r[0].off.Clonador;return r},['Clonador']);
for(const l of['lupa','bolha'])test('lente '+l,()=>{const r=base({ltipo:l},'elipse');delete r[0].off.Lente;const g=mkLayer('gerador',{gen:'linhas',freq:20});state.layers.unshift(g);return r},['Lente']);
const ok=[/retângulo \| cJunta/,/gradiente linear \| gcx/,/texto caixa \| (entrelinha|alinhar)/,/texto mov \| fxEixo/];return R0.filter(x=>!ok.some(r=>r.test(x)))})()
