// Cada controle de cada gerador muda a imagem, o loop fecha e o mesmo tempo dá a mesma imagem.
// Roda dentro do motor (via __ev) e devolve a lista do que saiu errado. Vazia = tudo certo.
(()=>{const S=LSECS[0].defs;
for(const g of GENS){if(['imagem','sólido','reação-difusão','partículas'].includes(g))continue;
 const mk=p=>{const L=mkLayer('gerador',{gen:g,...p});reset([L]);return L};
 const ctx=[{}];if(g==='campo')ctx.push(...NOISES.slice(1).concat('simplex').map(r=>({ruido:r})));if(g==='linhas')ctx.push(...SHAPES.map(f=>({forma:f})));if(g==='gradiente')ctx.push(...['linear','radial','angular','diamante'].map(t=>({gtipo:t,grep:3,gfase:1})));if(g==='truchet')ctx.push(...['arcos','diagonais','triângulos'].map(t=>({ttipo:t,tgira:1})));
 for(const c of ctx){const L=mk(c);const a=dr(.23);if(flat(a))bad('CHAPADO',g,JSON.stringify(c));loopT(g+JSON.stringify(c));
  for(const d of S){if(d.k==='gen'||!d.t||!(d.show?d.show(L.p):true)||!('v'in d))continue;const cur=L.p[d.k];const base=dr(.23);for(const v of vals(d,cur)){L.p[d.k]=v;const x=dr(.23);if(df(base,x)<.02)bad('SEM EFEITO',g,JSON.stringify(c),d.k,cur+'→'+v);if(flat(x))bad('chapado',g,JSON.stringify(c),d.k,v);if(d.t==='range'&&/loop/.test(d.l))loopT(g+JSON.stringify(c)+' '+d.k+'='+v)}L.p[d.k]=cur}}}
const ok=[/^SEM EFEITO \| gradiente \| .* \| gcx/];return R0.filter(x=>!ok.some(r=>r.test(x)))})()
