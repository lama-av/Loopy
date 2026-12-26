// Funções usadas pela auditoria: desenha um tempo, compara duas imagens e anota o que não muda, não fecha ou não se repete.
var _c=document.createElement('canvas');
function dr(ph){phase=ph;keysT=-1;state.layers.forEach(L=>L._dirty=true);applyKeys(true);renderFrame();const w=160,hh=Math.round(160*H/W);_c.width=w;_c.height=hh;const g=_c.getContext('2d',{willReadFrequently:true});g.drawImage(glc,0,0,w,hh);return g.getImageData(0,0,w,hh).data}
function df(a,b){let s=0;for(let i=0;i<a.length;i++)s+=Math.abs(a[i]-b[i]);return +(s/a.length*4/3).toFixed(3)}
function flat(a){let m=[255,255,255],M=[0,0,0];for(let i=0;i<a.length;i+=4)for(let k=0;k<3;k++){m[k]=Math.min(m[k],a[i+k]);M[k]=Math.max(M[k],a[i+k])}return Math.max(M[0]-m[0],M[1]-m[1],M[2]-m[2])<4}
var R0=[],bad=(...x)=>R0.push(x.join(' | '));
function reset(ls){state.layers=ls;state.active=ls[ls.length-1].id;state.loop=4;state.grao=0;state.rastro=0;state.aber=0;state.colorama=0;state.time.wa=null;sel=[];simClock=0;clearFin();for(const L of ls)L._rd&&(L._rd.reset=true)}
function vals(d,cur){const o=typeof d.o==='function'?[]:d.o;return d.t==='range'?[d.min,d.max,d.min+Math.round((d.max-d.min)*.37/d.step)*d.step].filter(v=>v!==cur):d.t==='select'?(o||[]).filter(v=>v!==cur):d.t==='check'?[!cur]:[]}
var loopT=(nome)=>{const a=dr(0),b=dr(.99999),c=dr(.37),d=dr(0);const j=df(a,b),m=df(a,c);if(j>Math.max(.6,m*.25))bad('LOOP não fecha',nome,'salto '+j,'meio '+m);if(df(a,d)>.01)bad('NÃO REPETE',nome,df(a,d))};
