// Módulo vetorial, efeitos finais e exemplos prontos.
// Roda dentro do motor (via __ev) e devolve a lista do que saiu errado. Vazia = tudo certo.
(async()=>{const mk=(p)=>{const f=mkLayer('gerador',{gen:'campo',tmodo:'mapa de cores',mapa:['1','p','2']});const L=mkLayer('conteúdo');const e=mkEl('grade',100,100,880,1100,{cor:'3',gCols:20,...p});L.els.push(e);reset([f,L]);return[e,L,f]};
for(const m of Object.keys(GMODS)){const [e,L]=mk({gMod:m});loopT('módulo '+m);const b=dr(.2);L.on=false;const off=dr(.2);L.on=true;if(df(b,off)<.1)bad('SEM EFEITO módulo',m);
 for(const [k,vs] of Object.entries({gCols:[8,60],gGap:[.6],gCon:[3],gInv:[true],gCorAmostra:[true],gFundo:[true],...(m==='dither'?{gDither:['difusão']}:{}),...(m==='ascii'?{gAscii:[' ab#']}:{}),...(m==='emoji'?{gEmoji:['🙂🔥']}:{})})){const c=e.p[k];let ok=0;for(const v of vs){e.p[k]=v;if(df(b,dr(.2))>.02)ok++}if(c===undefined)delete e.p[k];else e.p[k]=c;if(!ok&&!(k==='gGap'&&['ascii','emoji'].includes(m)))bad('SEM EFEITO',m,k)}}
// finais
const base=()=>{const L=mkLayer('conteúdo');const e=mkEl('retângulo',250,350,420,380,{cor:'2',oscX:200});L.els.push(e);reset([L])};
base();let b=dr(.2);for(const [k,v] of [['grao',.3],['aber',.7],['colorama',1]]){if(!(k in state))bad('??',k);state[k]=v;const x=dr(.2);if(df(b,x)<.02)bad('SEM EFEITO final',k);loopT('final '+k);state[k]=0}
state.rastro=.8;for(let i=0;i<8;i++)dr(i/20);if(df(b,dr(.2))<.5)bad('SEM EFEITO final rastro');state.rastro=0;
for(const n of Object.keys(PRESETS)){loadComp(PRESETS[n](),{hist:false,playing:false});setSize(...dims(.25));const g=state.grao,r=state.rastro;state.grao=0;state.rastro=0;clearFin();const sim=state.layers.some(L=>['reação-difusão','partículas'].includes(L.p.gen));for(let i=0;i<3;i++)dr(i/30);if(flat(dr(.2)))bad('CHAPADO exemplo',n);if(!sim)loopT('exemplo '+n);}
const ok=[];return R0.filter(x=>!ok.some(r=>r.test(x)))})()
