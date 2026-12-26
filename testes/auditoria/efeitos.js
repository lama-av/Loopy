// Cada efeito de camada, em gerador e em conteúdo.
// Roda dentro do motor (via __ev) e devolve a lista do que saiu errado. Vazia = tudo certo.
(()=>{const act={Tom:{},Transformar:{dzoom:1.4},Simetria:{sim:'caleidoscópio'},Onda:{onda:.1},'Domain warp':{warp:.2},Repetir:{repetir:3},Desfoque:{blur:10},Pixelizar:{mosaico:30,mosEstilo:'chapado'},Retícula:{ret:'pontos',celula:24},Tinta:{}};
for(const s of LSECS.slice(1)){if(!act[s.n])continue;for(const kind of['gerador','conteúdo']){
 const mk=p=>{const L=mkLayer(kind,{...(kind==='gerador'?{gen:'campo'}:{}),...p});if(kind==='conteúdo'){L.els.push(mkEl('retângulo',150,200,500,300,{cor:'2'}),mkEl('elipse',400,500,500,600,{cor:'3',preencher:'gradiente',gcores:['1','4']}))}const f=mkLayer('gerador',{gen:'gradiente',tmodo:'mapa de cores',mapa:['1','5']});reset([f,L]);return L};
 const L=mk(act[s.n]);const nome=kind+' '+s.n;loopT(nome);const base=dr(.23);
 if(Object.keys(act[s.n]).length){L.off[s.n]=true;const o=dr(.23);if(df(base,o)<.02)bad('SEÇÃO DESLIGADA IGUAL',nome);L.off[s.n]=false}
 for(const d of s.defs){if(!('v'in d)||(d.show&&!d.show(L.p)))continue;const cur=L.p[d.k];for(const v of d.k==='tmodo'?vals({...d,o:TMODOS(L.p)},cur):vals(d,cur)){L.p[d.k]=v;const x=dr(.23);if(df(base,x)<.02)bad('SEM EFEITO',nome,d.k,cur+'→'+v);if(flat(x))bad('chapado',nome,d.k,v);if(d.t==='range'&&/loop/.test(d.l))loopT(nome+' '+d.k+'='+v);
   if(d.t==='select')for(const d2 of s.defs){if(d2===d||d2.t!=='range'||(d2.show&&!d2.show(L.p)))continue;const c2=L.p[d2.k],b2=dr(.23);let ok=0;for(const v2 of vals(d2,c2)){L.p[d2.k]=v2;if(df(b2,dr(.23))>=.02)ok++}L.p[d2.k]=c2;if(!ok)bad('sem efeito',nome,d.k+'='+v,d2.k)}}L.p[d.k]=cur}}}
const ok=[/^chapado \| gerador Tom \| brilho \| 1$/,/blend \| normal→escurecer$/,/blend=clarear \| opac$/];return R0.filter(x=>!ok.some(r=>r.test(x)))})()
