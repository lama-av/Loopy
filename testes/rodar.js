// Testes do Loopy no navegador (Playwright). Uso:
//   npm test              roda todos
//   node rodar.js 001 005 roda só os que começam com esses números
// O motor vive numa função fechada: a cópia servida aqui ganha uma porta de teste (window.__ev). O arquivo original não muda.
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os');
const MOTOR = path.join(__dirname, '..', 'motor-kv', 'index.html');
const src = fs.readFileSync(MOTOR, 'utf8'), fim = src.lastIndexOf('})();\n</script>');
if (fim < 0) throw new Error('Não achei o fim do motor em ' + MOTOR);
const pagina = src.slice(0, fim) + 'window.__ev=c=>eval(c);\n' + src.slice(fim);
const testes = [];
const teste = (nome, f) => testes.push({ nome, f });
const igual = (a, b, m) => { const x = JSON.stringify(a), y = JSON.stringify(b); if (x !== y) throw new Error(`${m || 'valor'}: esperado ${y}, veio ${x}`); };
const certo = (v, m) => { if (!v) throw new Error(m || 'condição falsa'); };

let browser, url;
// Abre o Loopy num navegador limpo. opt.antes roda antes da página (para preparar localStorage, por exemplo).
async function abrir(opt = {}) {
  const ctx = await browser.newContext({ viewport: opt.vp || { width: 1440, height: 900 }, acceptDownloads: true, ...(opt.ctx || {}) });
  await ctx.route('**/*', (r) => (r.request().url().startsWith(url) || !/^https?:/.test(r.request().url()) ? r.continue() : r.abort())); // sem internet
  if (opt.antes) await ctx.addInitScript(opt.antes);
  const p = await ctx.newPage(), erros = [];
  p.on('pageerror', (e) => erros.push(e.message));
  const pronto = () => p.waitForFunction(() => window.__ev && document.querySelector('.win,.wstrip'), null, { timeout: 30000 });
  await p.goto(url); await pronto();
  const E = (c) => p.evaluate((c) => window.__ev(c), c);
  const calmo = () => E(`hideAllNews();setPlaying(false);state.quality=.25;0`);
  await calmo();
  return { p, ctx, E, erros, calmo, recarregar: async () => { await p.reload(); await pronto(); await calmo(); }, fechar: () => ctx.close() };
}
// Prancheta 1 com um retângulo só; devolve o id dele
const limpa = (o) => o.E(`(()=>{const pr=BOARDS.list.find(isPr);if(BOARDS.list[BOARDS.cur]!==pr)switchBoard(BOARDS.list.indexOf(pr));setDoc(DOCS['Post 1080×1350']||{w:1080,h:1350,unit:'px',dpi:72});state.layers=[mkLayer('conteúdo')];state.active=state.layers[0].id;state.grao=0;
  const e=mkEl('retângulo',100,100,300,300,{cor:'2'});state.layers[0].els.push(e);sel=[e.id];afterStructural();dirty(true);commitNow();return e.id})()`);
const NOVA = (n) => `(()=>{boardSnap();BOARDS.list.push({id:uid(),kind:'prancheta',name:'${n}',data:{...clone(serial()),layers:[]},thumb:''});boardLoad(BOARDS.list.length-1);return BOARDS.list[BOARDS.cur].id})()`;
const PNG = 'iVBORw0KGgoAAAANSUhEUgAAAAIAAAACCAYAAABytg0kAAAAFElEQVR4nGP8z8Dwn4GBgYGJAQoAHxcCAk+Uzr4AAAAASUVORK5CYII=';
const espera = (ms) => new Promise((r) => setTimeout(r, ms));
async function baixar(o, acao) { const [d] = await Promise.all([o.p.waitForEvent('download', { timeout: 45000 }), acao()]); const f = path.join(os.tmpdir(), 'loopy-teste-' + process.pid + '-' + d.suggestedFilename()); await d.saveAs(f); const b = fs.readFileSync(f); fs.unlinkSync(f); return { nome: d.suggestedFilename(), b }; }

teste('001 chaves animam na exportação', async (o) => {
  await limpa(o);
  const r = await o.E(`(async()=>{const e=state.layers[0].els[0];e.k={x:[{t:0,v:0,e:'linear'},{t:state.loop,v:700,e:'linear'}]};phase=.3;keysT=-1;applyKeys(true);const x0=e.x;const s=[],b=document.createElement('button'),p=document.createElement('div');p.innerHTML='<i></i>';
    await runFrames(.1,2,1,async()=>{s.push(glc.toDataURL())},b,p);return{n:s.length,d:new Set(s).size,volta:Math.abs(e.x-x0)<1e-6}})()`);
  igual(r.d, r.n, 'quadros diferentes'); certo(r.n > 5, 'poucos quadros'); certo(r.volta, 'o elemento não voltou ao tempo de antes');
});
teste('002 Ctrl+S baixa um projeto que reabre igual', async (o) => {
  await limpa(o);
  const f = await baixar(o, () => o.p.keyboard.press('Control+s'));
  certo(/\.motorkv\.json$/.test(f.nome), f.nome);
  const j = JSON.parse(f.b); igual(j.boards.list.length, 2, 'pranchetas no arquivo');
  const antes = await o.E(`JSON.stringify(serial().layers)`);
  await o.E(`state.layers[0].els=[];dirty(true);commitNow();0`);
  await o.p.locator('body > input[type=file]').setInputFiles({ name: 'a.motorkv.json', mimeType: 'application/json', buffer: f.b });
  await o.p.waitForFunction(() => window.__ev('state.layers[0].els.length') === 1);
  igual(await o.E(`JSON.stringify(serial().layers)`), antes, 'camadas');
});
teste('002 PNG mostra prévia com Baixar', async (o) => {
  await limpa(o); await o.E(`exportPNG(.25,false)`);
  const f = await baixar(o, () => o.p.click('.over a[download]')); igual(f.b.subarray(1, 4).toString(), 'PNG');
});
teste('002 no claude.ai sem permissão de download, o projeto aparece como texto', async (o) => {
  await limpa(o); await o.E(`window.claude={};saveProject()`); igual(JSON.parse(await o.p.inputValue('.over textarea')).boards.list.length, 2);
});
teste('003 com o localStorage cheio o projeto continua salvo', async (o) => {
  await limpa(o);
  await o.E(`(()=>{let s='x'.repeat(1<<20);for(let i=0;s.length>10;i++){try{localStorage.setItem('lixo'+i,s)}catch(e){s=s.slice(0,s.length>>1)}}})()`);
  await o.E(`state.layers[0].els[0].x=321;dirty(true);persistNow()`); await o.E(`histSnap(true)`);
  await o.recarregar(); igual(await o.E(`state.layers[0].els[0].x`), 321); certo(await o.E(`STORE.hist.length>0`), 'histórico vazio');
});
teste('003 sem banco e sem espaço, avisa', async (o) => {
  await limpa(o); await o.E(`(()=>{STORE.db.close();STORE.db=null;LS.set=()=>false;return persistNow()})()`);
  certo(/Sem espaço/.test(await o.p.textContent('.toast')), 'não avisou');
});
teste('003 projeto da v13.1 (duas chaves no localStorage) abre inteiro', async (o) => {
  const L = (t) => ({ format: 'A3 · 297×420 mm', loop: 8, layers: [{ id: 'l' + t, kind: 'conteúdo', name: t, p: {}, els: [{ id: 'e' + t, type: 'retângulo', x: 10, y: 10, w: 50, h: 50, p: {} }] }] });
  await o.p.evaluate((d) => new Promise((ok) => { localStorage.clear(); localStorage.setItem('motorkv4:auto', JSON.stringify(d.a)); localStorage.setItem('motorkv:pranchetas', JSON.stringify({ cur: 1, bg: '', list: [{ id: 'aa11', kind: 'comp', name: 'Uma', data: d.b }, { id: 'bb22', kind: 'prancheta', name: 'Dois', data: null }] })); window.__ev(`TEMP=true;STORE.db.close();0`); const r = indexedDB.deleteDatabase('loopy'); r.onsuccess = r.onerror = r.onblocked = () => ok(); }), { a: L('aberta'), b: L('outra') });
  await o.recarregar();
  igual(await o.E(`[BOARDS.list.map(b=>b.name),BOARDS.cur,state.layers[0].name,BOARDS.list[0].data.layers[0].name]`), [['Uma', 'Dois'], 1, 'aberta', 'outra']);
});
teste('004 trocar de prancheta e recarregar em seguida mantém as duas', async (o) => {
  await limpa(o); await o.E(NOVA('B')); await o.E(`(()=>{state.layers=[mkLayer('conteúdo')];state.layers[0].els.push(mkEl('elipse',5,5,99,99));dirty(true);switchBoard(BOARDS.list.findIndex(isPr))})()`);
  await o.recarregar();
  igual(await o.E(`[BOARDS.list[BOARDS.cur].name,state.layers[0].els.length,BOARDS.list.find(b=>b.name==='B').data.layers[0].els[0].w]`), ['Prancheta 1', 1, 99]);
});
teste('004 mudança feita logo antes de fechar não se perde', async (o) => {
  await limpa(o); await espera(700); await o.E(`state.layers[0].els[0].x=77;dirty(true);0`); await o.recarregar(); igual(await o.E(`state.layers[0].els[0].x`), 77);
});
teste('005 mover para outra prancheta e desfazer deixa só na origem', async (o) => {
  const id = await limpa(o); await o.E(NOVA('B')); await o.E(`switchBoard(BOARDS.list.findIndex(isPr))`);
  const conta = `BOARDS.list.map((b,i)=>(i===BOARDS.cur?serial():b.data).layers.flatMap(L=>L.els).filter(e=>e.id==='${id}').length)`;
  const antes = await o.E(conta);
  await o.E(`(()=>{const f=findEl('${id}');f.e.k={x:[{t:0,v:100,e:'linear'},{t:4,v:200,e:'linear'}]};f.e.x=1240+100;sel=['${id}'];checkTransfer()})()`);
  igual((await o.E(conta)).reduce((a, b) => a + b), 1, 'cópias depois de mover');
  igual(await o.E(`BOARDS.list.find(b=>b.name==='B').data.layers.flatMap(L=>L.els)[0].k.x.map(k=>k.v)`), [-1140, -1040], 'chaves deslocadas junto');
  await o.E(`undo()`); igual(await o.E(conta), antes, 'depois de desfazer');
  await o.E(`redo()`); igual((await o.E(conta)).reduce((a, b) => a + b), 1, 'depois de refazer');
});
teste('005 trocar de prancheta com o tempo parado desenha a que abriu', async (o) => {
  await limpa(o); await o.E(NOVA('B')); await espera(300); await o.E(`switchBoard(BOARDS.list.findIndex(isPr))`); await espera(400);
  igual(await o.E(`state.playing`), false); certo(await o.E(`(()=>{const c=document.createElement('canvas');c.width=c.height=40;const g=c.getContext('2d');renderBlit=0;g.drawImage(glc,0,0,40,40);const d=(x,y)=>[...g.getImageData(x,y,1,1).data].slice(0,3).join();return d(9,7)!==d(30,30)&&!needs})()`.replace('renderBlit=0;', '')), 'canvas vazio');
});
teste('005 trocar de prancheta não apaga o desfazer', async (o) => {
  await limpa(o); await o.E(NOVA('B')); await o.E(`switchBoard(BOARDS.list.findIndex(isPr))`); await o.E(`state.layers[0].els[0].x=500;dirty(true);commitNow()`);
  await o.E(`switchBoard(BOARDS.list.findIndex(b=>b.name==='B'))`); await o.E(`undo()`);
  igual(await o.E(`[BOARDS.list[BOARDS.cur].name,state.layers[0].els[0].x]`), ['Prancheta 1', 100], 'desfez no lugar certo');
});
teste('006 abrir projeto guarda o anterior e Ctrl+Z volta', async (o) => {
  await limpa(o); const n = await o.E(`STORE.hist.length`); const arq = await o.E(`(()=>{const d=projectData();d.boards.list.forEach(b=>b.data.layers=[]);d.layers=[];return JSON.stringify(d)})()`);
  await o.p.evaluate((t) => window.__ev(`openText`)({ name: 'x', text: t }), arq); await o.E(`histBusy`);
  igual(await o.E(`state.layers.length`), 0); igual(await o.E(`STORE.hist.length`), n + 1, 'versões guardadas');
  await o.E(`undo()`); igual(await o.E(`state.layers[0].els.length`), 1, 'Ctrl+Z');
});
teste('006 arquivo ruim não mexe no projeto aberto', async (o) => {
  await limpa(o); await o.p.evaluate(() => window.__ev(`openText`)({ name: 'x', text: '{"a":1}' })); igual(await o.E(`state.layers[0].els.length`), 1);
});
teste('007 imagem fica ao trocar, recarregar, desfazer e no arquivo', async (o) => {
  await limpa(o);
  await o.E(`(()=>{const L=mkLayer('gerador',{gen:'imagem'});state.layers.push(L);state.active=L.id;afterStructural();dirty(true);commitNow();showPanel('camada')})()`);
  await o.p.locator('#pn-camada input[type=file]').setInputFiles({ name: 'a.png', mimeType: 'image/png', buffer: Buffer.from(PNG, 'base64') });
  await o.p.waitForFunction(() => window.__ev('!!imgOf(state.layers[1])'));
  const tem = async (m) => { await o.p.waitForFunction(() => window.__ev(`!!imgOf(state.layers.find(L=>L.p.gen==='imagem'&&L.kind==='gerador'))`), null, { timeout: 5000 }).catch(() => { throw new Error('imagem sumiu: ' + m); }); };
  await o.E(`switchBoard(BOARDS.list.findIndex(b=>!isPr(b)))`); await o.E(`switchBoard(BOARDS.list.findIndex(isPr))`); await tem('troca');
  await o.E(`state.seed=9;dirty();commitNow();undo()`); await tem('desfazer'); await o.recarregar(); await tem('recarregar');
  const arq = await o.E(`projectFile().then(JSON.stringify)`); await o.E(`(async()=>{const id=state.layers.find(L=>L.p.img).p.img;IMGB.clear();IMGS.clear();await kvPut({['img:'+id]:undefined})})()`);
  await o.p.evaluate((t) => window.__ev(`openText`)({ name: 'x', text: t }), arq); await tem('arquivo');
});
teste('008 Ctrl+Alt+D e Ctrl+Alt+Y sem abrir o seletor de fontes', async (o) => {
  await limpa(o); const d = await o.E(`DARK`); await o.p.keyboard.press('Control+Alt+KeyD'); igual(await o.E(`[DARK,state.layers[0].els.length]`), [!d, 1]);
  await o.p.keyboard.press('Control+Alt+KeyY'); igual(await o.E(`state.layers[0].els.filter(e=>e.type==='nulo').length`), 1);
});
teste('008 Ctrl+Z e Espaço funcionam depois de mexer num slider ou botão', async (o) => {
  await limpa(o); await o.E(`showPanel('camada')`); const r = o.p.locator('#pn-camada input[type=range]').first(); await r.focus(); await o.p.keyboard.press('ArrowRight'); await espera(500);
  const i = await o.E(`HIST.i`); await o.p.keyboard.press('Control+z'); igual(await o.E(`HIST.i`), i - 1, 'desfazer');
  await o.p.keyboard.press('Space'); igual(await o.E(`state.playing`), true, 'Espaço no slider');
  await o.p.click('#play'); igual(await o.E(`state.playing`), false); await o.p.keyboard.press('Space'); igual(await o.E(`state.playing`), true, 'Espaço depois de clicar em Tocar');
});
teste('009 MP4 de A3 começa num tamanho que o formato aceita', async (o) => {
  await o.E(`setDoc(DOCS['A3 · 297×420 mm'],'A3 · 297×420 mm')`);
  const r = await o.E(`[mp4Fits(expScale('mp4')),dims(expScale('mp4')),expScale('png')===docPx()[0]/1080]`); certo(r[0], 'não cabe'); certo(r[1][0] >= 1080, 'pequeno demais'); certo(r[2], 'PNG deixou de usar o tamanho do documento');
});
teste('009 GIF de 30 qps não acelera e sai sem internet', async (o) => {
  await limpa(o); await o.E(`state.loop=1;0`); await o.E(`showPanel('exportar')`);
  const f = await baixar(o, () => o.E(`qRun=true;exportGIF({fmt:'gif',scale:.05,fps:30,loops:1},document.createElement('button'),Object.assign(document.createElement('div'),{innerHTML:'<i></i>'})).finally(()=>{qRun=false})`));
  let cs = 0, n = 0; for (let i = 0; i < f.b.length - 7; i++) if (f.b[i] === 0x21 && f.b[i + 1] === 0xf9 && f.b[i + 2] === 4 && f.b[i + 7] === 0) { cs += f.b.readUInt16LE(i + 4); n++; }
  igual([n, cs], [30, 100], 'quadros e centésimos');
});
teste('009 WebM sai sem internet', async (o) => {
  await limpa(o); await o.E(`state.loop=1;0`);
  const f = await baixar(o, () => o.E(`qRun=true;exportCodec({fmt:'webm',scale:.25,fps:12,loops:1},document.createElement('button'),Object.assign(document.createElement('div'),{innerHTML:'<i></i>'})).finally(()=>{qRun=false})`));
  certo(f.b.length > 500 && f.b.readUInt32BE(0) === 0x1a45dfa3, 'não é WebM');
});
teste('009 fila marca falhou quando falha e pronto quando sai', async (o) => {
  await limpa(o); await o.E(`EXPO.fmt='gif';EXPO.scale=.05;state.loop=1;queueAdd();EXPO.fmt='png';queueAdd();window.GifEnc={GIFEncoder(){return{}},quantize(){throw new Error('teste')}};0`);
  const h0 = await o.E(`HIST.stack.length`), f = await baixar(o, () => o.E(`queueRun()`)); certo(/\.png$/.test(f.nome), f.nome); await o.p.waitForFunction(() => !window.__ev('qRun'));
  igual(await o.E(`QUEUE.map(q=>q.st)`), ['falhou', 'pronto']); await espera(500); igual(await o.E(`HIST.stack.length`), h0, 'a fila criou passos no desfazer');
});
teste('009 SVG leva máscara, máscara invertida e recorte', async (o) => {
  await limpa(o);
  const px = await o.E(`(async()=>{const M=state.layers[0];M.on=false;const A=mkLayer('conteúdo');A.els.push(mkEl('retângulo',0,0,1080,1350,{cor:'2'}));A.p.mask=M.id;A.off={};state.layers.push(A);state.guides=false;
    const conta=async()=>{const{svg}=svgString({paper:false}),im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);await im.decode();const c=document.createElement('canvas');c.width=108;c.height=135;const g=c.getContext('2d');g.drawImage(im,0,0,108,135);const a=(x,y)=>g.getImageData(x,y,1,1).data[3]>128;return[a(25,25),a(80,100)]};
    const pos=await conta();A.p.maskInv=true;const neg=await conta();A.p.mask='';A.p.maskInv=false;A.p.clip=true;M.on=true;const cl=await conta();return[pos,neg,cl]})()`);
  igual(px.slice(0, 2), [[true, false], [false, true]], 'máscara e invertida'); igual(px[2], [true, false], 'recorte');
});
teste('010 prévia leve continua leve enquanto toca', async (o) => {
  await limpa(o); await o.E(`state.quality=1;PVW.lite=true;setPlaying(true);0`); await espera(600); igual(await o.E(`W`), 540, 'tocando'); await o.E(`setPlaying(false)`); await espera(300); igual(await o.E(`W`), 1080, 'pausado');
});
teste('010 arrastar elemento com chaves tocando pausa e guarda', async (o) => {
  const id = await limpa(o); await o.E(`(()=>{const e=findEl('${id}').e;e.k={x:[{t:0,v:100,e:'linear'},{t:8,v:110,e:'linear'}]};state.snap=false;setTool('sel');setPlaying(true)})()`); await espera(200);
  const q = await o.E(`(()=>{const r=ws.getBoundingClientRect();return[r.left+view.x+250*view.z,r.top+view.y+250*view.z,view.z]})()`);
  await o.p.mouse.move(q[0], q[1]); await o.p.mouse.down(); await o.p.mouse.move(q[0] + 20, q[1]); await o.p.mouse.move(q[0] + 60, q[1], { steps: 4 }); await o.p.mouse.up(); await espera(600);
  const r = await o.E(`[state.playing,findEl('${id}').e.x]`); igual(r[0], false, 'pausou'); certo(r[1] > 100 + 30 / q[2], 'voltou para ' + r[1]);
});
teste('010 excluir composição usada avisa onde, tira a referência e desfaz', async (o) => {
  await o.E(`switchBoard(BOARDS.list.findIndex(b=>!isPr(b)))`); await o.E(`deleteBoard()`);
  certo(/Prancheta 1/.test(await o.p.textContent('.ask')), 'não disse onde'); await o.p.click('.ask [data-y]');
  const refs = `BOARDS.list.flatMap((b,i)=>(i===BOARDS.cur?serial():b.data).layers.flatMap(L=>L.els)).filter(e=>e.type==='comp').length`;
  igual(await o.E(`[BOARDS.list.length,${refs}]`), [1, 0]); await o.E(`undo()`); igual(await o.E(`[BOARDS.list.length,${refs}]`), [2, 1], 'desfeito');
});
teste('011 textos com 11 px ou mais e Exportar à vista', async (o) => {
  await o.E(`showPanel('exportar')`); await espera(200);
  const r = await o.p.evaluate(() => { const ruins = new Set(); for (const e of document.querySelectorAll('.app *')) { if (!e.offsetParent || e.closest('svg')) continue; if ([...e.childNodes].some((n) => n.nodeType === 3 && n.data.trim()) && parseFloat(getComputedStyle(e).fontSize) < 11) ruins.add(e.className || e.tagName); }
    const b = document.querySelector('#pn-exportar [data-go]').getBoundingClientRect(), w = document.querySelector('#pn-exportar').closest('.wb').getBoundingClientRect(); return { ruins: [...ruins], vis: b.top >= w.top && b.bottom <= w.bottom + 1 }; });
  igual(r.ruins, [], 'textos pequenos'); certo(r.vis, 'botão Exportar fora da vista');
});
teste('011 a página não estoura a largura no celular', async (o) => { const r = await o.p.evaluate(() => [document.documentElement.scrollWidth, innerWidth]); certo(r[0] <= r[1], r.join(' > ')); });
testes[testes.length - 1].opt = { vp: { width: 390, height: 844 } };

teste('009 MP4 sai sem internet, com os quadros certos', async (o) => {
  await limpa(o); await o.E(`state.loop=1;0`);
  if (!(await o.E(`(async()=>{for(const c of['avc1.640028','avc1.42003e'])if((await VideoEncoder.isConfigSupported({codec:c,width:270,height:338,bitrate:14e6,framerate:12})).supported)return true;return false})()`))) { console.log('  (este navegador não codifica H.264: só confere a biblioteca)'); certo(await o.E(`typeof Mp4Muxer.Muxer==='function'`)); return; }
  const f = await baixar(o, () => o.E(`qRun=true;exportCodec({fmt:'mp4',scale:.25,fps:12,loops:1},document.createElement('button'),Object.assign(document.createElement('div'),{innerHTML:'<i></i>'})).finally(()=>{qRun=false})`));
  igual(f.b.subarray(4, 8).toString(), 'ftyp'); const i = f.b.indexOf('stsz'); igual(f.b.readUInt32BE(i + 12), 12, 'quadros');
});
for (const a of ['exemplo-v6.json', 'exemplo-v7.motorkv.json']) teste('012 projeto antigo abre: ' + a, async (o) => {
  const t = fs.readFileSync(path.join(path.dirname(MOTOR), 'amostras', a), 'utf8'), n = JSON.parse(t).layers.length;
  await o.p.evaluate((t) => window.__ev(`openText`)({ name: 'x', text: t }), t); igual(await o.E(`BOARDS.list.map((b,i)=>(i===BOARDS.cur?serial():b.data).layers.length)`), [1, n]);
});
teste('012 todos os painéis e menus abrem sem erro', async (o) => {
  const erros = []; o.p.on('console', (m) => m.type() === 'error' && !/Failed to load/.test(m.text()) && erros.push(m.text()));
  for (const k of await o.E(`Object.keys(PANELS)`)) { await o.E(`showPanel('${k}')`); await espera(60); certo(await o.E(`PANELS['${k}'].el.childElementCount>0`), 'painel vazio: ' + k); }
  for (let i = 0; i < await o.E(`MENUS().length`); i++) { await o.E(`openMenu(${i})`); certo((await o.p.locator('.mdrop button').count()) > 1, 'menu ' + i); } await o.E(`openMenu(-1)`);
  await o.E(`histDialog()`); await o.p.waitForSelector('.over [role=dialog]'); igual(erros, []);
});

// posição na tela de um ponto do canvas (x, y nas medidas do canvas das pranchetas)
const TELA = (x, y) => `(()=>{const r=ws.getBoundingClientRect(),V=cvGet();return[r.left+V.x+(${x})*V.z,r.top+V.y+(${y})*V.z]})()`;
const arrasta = async (o, a, b, solta = true) => { const [x, y] = await o.E(TELA(...a)), [u, v] = await o.E(TELA(...b)); await o.p.mouse.move(x, y); await o.p.mouse.down(); await o.p.mouse.move((x + u) / 2, (y + v) / 2, { steps: 3 }); await o.p.mouse.move(u, v, { steps: 3 }); if (solta) await o.p.mouse.up(); };
const LUGARES = `prList().map(b=>[b.x,b.y,b.cw])`;
teste('013 projeto sem posições abre em fila, como na v13', async (o) => {
  await limpa(o); await o.E(NOVA('B')); await o.E(NOVA('C')); await o.E('fitAll()');
  igual(await o.E(LUGARES), [[0, 0, 1080], [1240, 0, 1080], [2480, 0, 1080]]);
  const j = await o.E(`JSON.parse(JSON.stringify(projectData()))`); igual(j.schema, 11); j.schema = 10; j.boards.list.forEach((b) => { delete b.x; delete b.y; delete b.cw; });
  await o.E(`(openProject(${JSON.stringify(j)}),0)`); igual(await o.E(LUGARES), [[0, 0, 1080], [1240, 0, 1080], [2480, 0, 1080]]);
});
teste('013 arrastar o nome move, com desfazer e sem perder ao reabrir', async (o) => {
  await limpa(o); await o.E(NOVA('B')); await o.E('state.snap=false;fitAll();0'); await espera(80);
  const s = await o.p.locator('.sheet .prl').boundingBox(); await o.p.mouse.move(s.x + 5, s.y + 8); await o.p.mouse.down(); await o.p.mouse.move(s.x + 60, s.y + 90, { steps: 5 }); await o.p.mouse.up();
  const [a, b] = await o.E(LUGARES); igual(a, [0, 0, 1080]); certo(b[0] > 1300 && b[1] > 100, 'não moveu: ' + b);
  await o.E('undo()'); igual((await o.E(LUGARES))[1], [1240, 0, 1080], 'desfazer'); await o.E('redo()'); igual((await o.E(LUGARES))[1], b, 'refazer');
  await o.E('persistNow()'); await o.recarregar(); igual((await o.E(LUGARES))[1], b, 'depois de reabrir');
  await o.E('fitAll()'); await espera(80);
  const l = await o.p.locator('#others span').boundingBox(); await o.p.mouse.move(l.x + 5, l.y + 8); await o.p.mouse.down(); await o.p.mouse.move(l.x + 5, l.y + 60, { steps: 4 }); await o.p.mouse.up();
  certo((await o.E(LUGARES))[0][1] > 60, 'a vizinha não moveu'); igual(await o.E('BOARDS.list[BOARDS.cur].name'), await o.E('prList()[0].name'), 'a movida fica aberta');
});
teste('013 mudar o tamanho pela borda não mexe no desenho', async (o) => {
  await limpa(o); await o.E(`state.snap=false;state.layers[0].els[0].p.contorno=20;fitView();setTool('prancheta');commitNow();view.z*=.5;applyView();0`); await espera(60);
  const onde = `(()=>{const e=state.layers[0].els[0],b=BOARDS.list[BOARDS.cur],k=b.cw/1080;return[b.x+e.x*k,b.y+e.y*k,e.w*k,e.h*k,e.p.contorno*k].map(v=>Math.round(v*10)/10)})()`;
  const a = await o.E(onde); await arrasta(o, [0, 0], [-540, -200]);
  igual(await o.E(onde), a, 'desenho no canvas'); const d = await o.E('docPx()'); certo(Math.abs(d[0] - 1620) < 8 && Math.abs(d[1] - 1550) < 8, 'documento ' + d);
  await o.E('undo()'); igual(await o.E('docPx()'), [1080, 1350], 'desfazer'); igual(await o.E(onde), a);
});
teste('013 criar arrastando nasce onde foi desenhada', async (o) => {
  await limpa(o); await o.E(`state.snap=false;fitView();setTool('prancheta');view.z*=.4;applyView();0`); await espera(60);
  await arrasta(o, [1300, 100], [1840, 640]); const b = (await o.E(LUGARES))[1];
  certo(Math.abs(b[0] - 1300) < 8 && Math.abs(b[1] - 100) < 8 && Math.abs(b[2] - 540) < 8, 'lugar ' + b); igual(await o.E('BOARDS.cur'), await o.E('BOARDS.list.indexOf(prList()[1])'));
});
teste('013 elemento passa para prancheta de outro tamanho sem mudar de lugar', async (o) => {
  const id = await limpa(o); await o.E(`state.snap=false;BOARDS.list.push({id:uid(),kind:'prancheta',name:'Meia',data:{...clone(serial()),layers:[]},thumb:'',x:0,y:1500,cw:540});layoutOthers();fitAll();0`); await espera(60);
  await arrasta(o, [250, 250], [270, 1800]);
  await o.p.waitForFunction(() => window.__ev(`prList()[1].data.layers.length`) === 1);
  const e = await o.E(`prList()[1].data.layers[0].els[0]`); igual(await o.E('state.layers[0].els.length'), 0);
  const p = [e.x / 2, 1500 + e.y / 2, e.w / 2, e.h / 2]; [120, 1650, 300, 300].forEach((v, i) => certo(Math.abs(p[i] - v) < 6, 'ficou em ' + p));
});
teste('013 tornar independente copia só naquele lugar', async (o) => {
  await limpa(o); const r = await o.E(`(()=>{const c=BOARDS.list.find(b=>!isPr(b)),L=state.layers[0],a=mkEl('comp',0,0,500,500,{ref:c.id,vel:1,off:0}),b=mkEl('comp',500,0,500,500,{ref:c.id,vel:1,off:0});L.els.push(a,b);commitNow();const n=BOARDS.list.length;sel=[b.id];refreshPanels('elemento');return{n,a:a.id,b:b.id,c:c.id,cur:BOARDS.list[BOARDS.cur].id}})()`);
  await o.E(`showPanel('elemento')`); await o.p.click('[data-ind]');
  igual(await o.E('BOARDS.list.length'), r.n + 1); igual(await o.E(`findEl('${r.a}').e.p.ref`), r.c); certo((await o.E(`findEl('${r.b}').e.p.ref`)) !== r.c); igual(await o.E('BOARDS.list[BOARDS.cur].id'), r.cur, 'prancheta aberta');
  await o.E('undo()'); igual(await o.E('BOARDS.list.length'), r.n);
});
teste('013 painel: duplicar, excluir e organizar em fila', async (o) => {
  await limpa(o); await o.E(`showPanel('pranchetas')`); await o.p.click('[data-dp]'); igual((await o.E(LUGARES)).length, 2);
  await o.E(`prList()[1].x=5000;prList()[1].y=900;layoutOthers();0`); await o.p.click('[data-row]'); igual(await o.E(LUGARES), [[0, 0, 1080], [1240, 0, 1080]]);
  await o.p.click('[data-dl]'); igual((await o.E(LUGARES)).length, 1);
});
teste('013 pranchetas paradas ou fora da tela não são redesenhadas', async (o) => {
  await limpa(o); await o.E(NOVA('B')); await o.E(`fitAll();0`); await espera(200);
  const conta = `(async()=>{let n=0;const f=swapSize,w=[...OTH.values()][0],c=w.querySelector('canvas').getContext('2d'),g=c.drawImage.bind(c);c.drawImage=(...a)=>{n++;g(...a)};setPlaying(true);await new Promise(r=>setTimeout(r,500));setPlaying(false);delete c.drawImage;return n})()`;
  igual(await o.E(conta), 0, 'parada');
  await o.E(`(()=>{const b=prList()[0];b.data.layers[0].els[0].p.girar=1;dropPre(b);othDirty=true;needs=true})()`); await espera(100); certo(await o.E(conta) > 1, 'animada deveria redesenhar');
  await o.E(`view.x=-99999;view.fitted=false;applyView();0`); await espera(50); igual(await o.E(conta), 0, 'fora da tela');
});

// elemento com duas linhas de chaves; loop de 8 s a 30 quadros
const COMCHAVES = `(()=>{const e=state.layers[0].els[0];state.loop=8;state.time.fps=30;TLU.open=true;TLU.graph=false;TLU.z=1;e.k={x:[{t:1,v:100,e:'linear'},{t:3,v:500,e:'linear'}],y:[{t:1,v:100,e:'suave'},{t:2,v:300,e:'suave'},{t:5,v:200,e:'suave'}]};sel=[e.id];setTime(2);keysDone();return 0})()`;
const TEMPOS = `(()=>{const k=state.layers[0].els[0].k||{};return Object.fromEntries(Object.entries(k).map(([p,l])=>[p,l.map(x=>Math.round(x.t*100)/100)]))})()`;
const chave = async (o, p, i) => { const b = await o.p.locator(`.tla .key[data-p="${p}"][data-i="${i}"]`).boundingBox(); return [b.x + b.width / 2, b.y + b.height / 2]; };
teste('014 apagar ou mudar a curva de uma chave não cria outra no tempo atual', async (o) => {
  await limpa(o); await o.E(COMCHAVES); await o.p.mouse.click(...await chave(o, 'x', 0)); await o.E('setTime(2)');
  await o.p.selectOption('.tl [data-a="ease"]', 'entrada'); igual(await o.E(TEMPOS), { x: [1, 3], y: [1, 2, 5] });
  await o.p.keyboard.press('Delete'); igual(await o.E(TEMPOS), { x: [3], y: [1, 2, 5] }); igual(await o.E('state.layers[0].els.length'), 1, 'o elemento fica');
  await o.E('undo()'); igual(await o.E(TEMPOS), { x: [1, 3], y: [1, 2, 5] });
});
teste('014 retângulo seleciona várias chaves e arrastar move todas', async (o) => {
  await limpa(o); await o.E(COMCHAVES); const a = await chave(o, 'x', 0), b = await chave(o, 'y', 1);
  await o.p.mouse.move(a[0] - 12, a[1] - 8); await o.p.mouse.down(); await o.p.mouse.move(b[0] + 8, b[1] + 8, { steps: 4 }); await o.p.mouse.up();
  igual(await o.E('keySel().length'), 3); igual(await o.E('Math.round(curT()*100)/100'), 2, 'o tempo não muda');
  const s = await o.E(`tlEl.querySelector('.tlm').getBoundingClientRect().width/8`), c = await chave(o, 'x', 0);
  await o.p.mouse.move(...c); await o.p.mouse.down(); await o.p.mouse.move(c[0] + s, c[1], { steps: 4 }); await o.p.mouse.up();
  igual(await o.E(TEMPOS), { x: [2, 3], y: [2, 3, 5] }); igual(await o.E('keySel().length'), 3, 'continuam selecionadas');
  await o.p.keyboard.press('Alt+ArrowLeft'); igual((await o.E(TEMPOS)).x[0], 1.97); await o.E('undo();undo()'); igual(await o.E(TEMPOS), { x: [1, 3], y: [1, 2, 5] });
});
teste('014 copiar e colar chaves em outro elemento, no tempo atual', async (o) => {
  await limpa(o); await o.E(COMCHAVES); await o.p.mouse.click(...await chave(o, 'x', 0)); await o.p.keyboard.down('Shift'); await o.p.mouse.click(...await chave(o, 'x', 1)); await o.p.keyboard.up('Shift');
  igual(await o.E('keySel().length'), 2); await o.p.keyboard.press('Control+c');
  await o.E(`(()=>{const e=mkEl('elipse',0,0,50,50);state.layers[0].els.push(e);sel=[e.id];afterStructural();setTime(4);commitNow()})()`); await o.p.keyboard.press('Control+v');
  igual(await o.E(`state.layers[0].els[1].k.x.map(k=>[Math.round(k.t*100)/100,k.v,k.e])`), [[4, 100, 'linear'], [6, 500, 'linear']]);
  await o.p.keyboard.press('j'); igual(await o.E('Math.round(curT()*100)/100'), 4, 'J não sai da primeira'); await o.p.keyboard.press('k'); igual(await o.E('Math.round(curT()*100)/100'), 6);
  await o.E('sel=[state.layers[0].els[0].id];TLU.ks=[];refreshPanels("elemento")'); await o.p.keyboard.press('Control+c'); await o.p.keyboard.press('Control+v'); igual(await o.E('state.layers[0].els.length'), 3, 'elemento volta a copiar');
});
teste('014 alça do gráfico muda a curva, e ela fica no arquivo', async (o) => {
  await limpa(o); await o.E(COMCHAVES); await o.E(`(()=>{const e=state.layers[0].els[0];TLU.prop='x';TLU.graph=true;TLU.ks=[{p:'x',k:e.k.x[0]}];renderTL()})()`);
  const meio = `evalK(state.layers[0].els[0].k.x,2)`; igual(await o.E(meio), 300);
  const h = await o.p.locator('.tlg .gh').first().boundingBox(); await o.p.mouse.move(h.x + 5, h.y + 5); await o.p.mouse.down(); await o.p.mouse.move(h.x + 5, h.y - 40, { steps: 4 }); await o.p.mouse.up();
  const v = await o.E(meio); certo(v > 330, 'curva não mudou: ' + v); igual(await o.E(`state.layers[0].els[0].k.x.map(k=>k.e)`), ['curva', 'linear']);
  await o.E('persistNow()'); await o.recarregar(); igual(await o.E(meio), v, 'depois de reabrir');
  igual(await o.E(`['linear'].map(n=>Math.round(bezF(EASEC[n],.25)*100)/100)`), [.25]);
});

const LONGO = (loop = 60) => `(()=>{state.loop=${loop};const e=state.layers[0].els[0];e.k={x:[{t:0,v:0,e:'linear'},{t:${loop},v:700,e:'linear'}]};commitNow();EXPO.scale=.25;EXPO.fps=12;setTime(1);return 0})()`;
const SOLTO = `!busy&&!EXPJ&&!document.querySelector('.expj')&&![...document.body.children].some(x=>x.inert)`;
for (const fmt of ['seq', 'gif', 'webm', 'svgseq', 'lottie']) teste(`015 cancelar no meio: ${fmt}`, async (o) => {
  await limpa(o); await o.E(LONGO()); const antes = await o.E('[W,H,phase,JSON.stringify(serial())]'); let baixou = 0; o.p.on('download', () => baixou++);
  await o.E(`window.fim=null;runExport({fmt:'${fmt}',scale:.25,fps:12,loops:1},document.createElement('button'),Object.assign(document.createElement('div'),{innerHTML:'<i></i>'})).then(r=>{window.fim={r}});0`);
  await o.p.waitForFunction(() => /quadro [1-9]\d* de/.test((document.querySelector('.expj .t') || {}).textContent || ''));
  certo(await o.E(`document.querySelector('.app').inert`), 'a tela devia ficar parada'); await o.p.keyboard.press('Control+z');
  await o.p.click('.expj button'); await o.p.waitForFunction(() => window.fim, null, { timeout: 10000 });
  igual(await o.E('fim.r'), false); igual(await o.p.textContent('.toast'), 'Exportação cancelada'); certo(await o.E(SOLTO), 'a tela não voltou');
  igual(await o.E('[W,H,phase,JSON.stringify(serial())]'), antes, 'projeto e tempo'); await espera(200); igual(baixou, 0, 'baixou arquivo');
});
teste('015 cancelar para a fila inteira e ela pode recomeçar', async (o) => {
  await limpa(o); await o.E(LONGO()); await o.E(`EXPO.fmt='seq';queueAdd();queueAdd();window.fim=0;queueRun().then(()=>{window.fim=1});0`);
  await o.p.waitForFunction(() => /quadro [1-9]/.test((document.querySelector('.expj .t') || {}).textContent || '')); await o.p.click('.expj button'); await o.p.waitForFunction(() => window.fim);
  igual(await o.E('QUEUE.map(q=>q.st)'), ['na fila', 'na fila']); certo(/^Fila cancelada/.test(await o.p.textContent('.toast')), 'aviso'); certo(await o.E(SOLTO), 'a tela não voltou');
  await o.E('state.loop=1;state.layers[0].els[0].k={};commitNow();QUEUE.length=1;0'); const f = await baixar(o, () => o.E('queueRun()')); certo(/\.zip$/.test(f.nome), f.nome); igual(await o.E('QUEUE[0].st'), 'pronto');
});
teste('015 sequência PNG gera um .zip íntegro', async (o) => {
  await limpa(o); await o.E(LONGO(1)); const f = await baixar(o, () => o.E(`qRun=true;exportSeq({scale:.25,fps:12,loops:1},document.createElement('button'),Object.assign(document.createElement('div'),{innerHTML:'<i></i>'})).finally(()=>{qRun=false})`));
  const crc = (b) => { let c = -1; for (const x of b) { c ^= x; for (let i = 0; i < 8; i++) c = (c >>> 1) ^ (c & 1 ? 0xEDB88320 : 0); } return ~c >>> 0; }; let i = 0, n = 0;
  while (f.b.readUInt32LE(i) === 0x04034b50) { const sz = f.b.readUInt32LE(i + 18), d = i + 30 + f.b.readUInt16LE(i + 26) + f.b.readUInt16LE(i + 28), q = f.b.subarray(d, d + sz); igual(q.subarray(1, 4).toString(), 'PNG'); igual(crc(q), f.b.readUInt32LE(i + 14), 'verificação'); i = d + sz; n++; }
  igual(n, 12, 'quadros'); igual(f.b.readUInt32LE(i), 0x02014b50, 'índice do zip');
});
teste('015 linha do tempo com muitos elementos monta a lista de pais só ao abrir', async (o) => {
  await limpa(o); await o.E(`(()=>{const L=state.layers[0];for(let i=0;i<150;i++){const e=mkEl('retângulo',i,i,20,20);L.els.push(e)}L.els[1].p.pai=L.els[0].id;(L.els[1].p._on||(L.els[1].p._on={}));afterStructural();renderTL();return 0})()`);
  certo(await o.E(`tlEl.querySelectorAll('select[data-pk] option').length`) < 400, 'montou todas as listas');
  const s = o.p.locator('.tl select[data-pk]').first(); await s.focus(); const n = await s.locator('option').count(); certo(n > 140, 'lista curta: ' + n);
  const id = await s.getAttribute('data-pk'), alvo = await s.locator('option').nth(5).getAttribute('value'); await s.selectOption(alvo); igual(await o.E(`findEl('${id}').e.p.pai`), alvo);
});

// Auditoria: varre todos os controles, um por um (arquivos em auditoria/). Um controle novo entra sozinho.
const AUD = (n) => fs.readFileSync(path.join(__dirname, 'auditoria', n + '.js'), 'utf8');
for (const n of ['geradores', 'efeitos', 'elementos', 'modulos', 'svg', 'animacao']) teste('016 auditoria: ' + n, async (o) => {
  await o.E(`busy=true;setDoc({w:1080,h:1350,unit:'px',dpi:72});0`); await o.E(`window.__aud=async()=>{${AUD('base')};return await ${AUD(n).replace(/^\/\/.*$/gm, '')}};0`);
  const r = await o.p.evaluate(() => window.__aud()); if (r.length) throw new Error(`${r.length} achados: ` + r.slice(0, 12).join(' ; ')); igual(await o.E('gl.getError()'), 0, 'erro da placa de vídeo');
});
const NADA = `document.createElement('button'),Object.assign(document.createElement('div'),{innerHTML:'<i></i>'})`;
teste('016 exportar partículas duas vezes dá os mesmos quadros', async (o) => {
  await limpa(o); const r = await o.E(`(async()=>{state.layers=[mkLayer('gerador',{gen:'partículas'})];state.active=state.layers[0].id;state.loop=1;afterStructural();const f=async()=>{const s=[];await runFrames(.25,12,1,async()=>{s.push(glc.toDataURL())},${NADA});return s.join()};const a=await f();for(let i=0;i<9;i++){simRun=true;simDt=.05;renderFrame()}return a===await f()})()`); certo(r, 'saiu diferente');
});
teste('016 título mostra o arquivo e • quando falta salvar', async (o) => {
  await limpa(o); igual(await o.p.title(), 'Loopy'); await baixar(o, () => o.p.keyboard.press('Control+s')); await o.p.waitForFunction(() => /· Loopy$/.test(document.title)); certo(!(await o.p.title()).startsWith('•'), 'não mudou nada');
  await o.E('state.layers[0].els[0].x=444;dirty(true);commitNow()'); certo((await o.p.title()).startsWith('• '), await o.p.title()); await o.E('undo()'); certo(!(await o.p.title()).startsWith('•'), 'desfez até o salvo');
});

teste('017 partículas e reação-difusão repetem sem corte', async (o) => {
  await limpa(o); const r = await o.E(`(async()=>{const c=document.createElement('canvas');c.width=160;c.height=200;const g=c.getContext('2d',{willReadFrequently:true}),dif=(a,b)=>{let s=0;for(let i=0;i<a.length;i++)s+=Math.abs(a[i]-b[i]);return s},out=[];
    for(const gen of['partículas','reação-difusão']){state.layers=[mkLayer('gerador',{gen})];state.active=state.layers[0].id;state.loop=1;state.grao=0;afterStructural();const F=[];await runFrames(.25,20,1,async()=>{g.drawImage(glc,0,0,160,200);F.push(g.getImageData(0,0,160,200).data)},${NADA});const p=F.slice(1).map((f,i)=>dif(F[i],f));out.push([gen,dif(F.at(-1),F[0])<=Math.max(...p)*1.3&&Math.min(...p)>0,!state.layers[0]._xf])}return out})()`);
  igual(r, [['partículas', true, true], ['reação-difusão', true, true]]);
});
teste('017 lista de atalhos abre com ? e fecha com Esc', async (o) => {
  await limpa(o); await o.p.keyboard.press('Shift+?'); certo(await o.p.locator('.keysd').isVisible(), 'não abriu'); await o.p.keyboard.press('Delete'); await o.p.keyboard.press('Escape'); igual(await o.p.locator('.keysd').count(), 0); igual(await o.E('state.layers[0].els.length'), 1, 'o atalho agiu por trás');
  await o.E('histDialog()'); certo(await o.p.locator('.histd').evaluate((x) => getComputedStyle(x).backgroundColor !== 'rgba(0, 0, 0, 0)' && getComputedStyle(x).position !== 'fixed'), 'histórico sem cartão');
});
teste('017 todos os itens de menu rodam sem erro', async (o) => {
  await limpa(o); const n = await o.E('MENUS().map(m=>m.it.length)'); let k = 0;
  for (let i = 0; i < n.length; i++) for (let j = 0; j < n[i]; j++) { const t = await o.E(`(()=>{const x=MENUS()[${i}]?.it[${j}];if(!x||x==='-'||x.dis)return'';x.f();return x.t})()`); if (!t) continue; k++; await espera(25); if (o.erros.length) throw new Error(t + ': ' + o.erros[0]); await o.E(`document.querySelectorAll('.over,.ncomp').forEach(x=>x.remove());setPlaying(false);0`); }
  certo(k > 45, 'poucos itens: ' + k);
});
teste('017 todo controle visível tem nome', async (o) => {
  await limpa(o); const ruins = [];
  for (const k of await o.E('Object.keys(PANELS)')) { await o.E(`showPanel('${k}')`); await espera(40); ruins.push(...await o.p.evaluate(() => [...document.querySelectorAll('button,input,select,textarea,[role=button],a[href]')].filter((x) => x.offsetParent && !((x.getAttribute('aria-label') || x.title || x.textContent || x.placeholder || '').trim() && x.tagName !== 'SELECT' || x.getAttribute('aria-label') || x.title || [...(x.labels || [])].some((l) => l.textContent.trim()))).map((x) => x.outerHTML.slice(0, 90)))); }
  igual([...new Set(ruins)], []);
});

teste('018 controles em uma linha, e a preferência volta ao formato antigo', async (o) => {
  await limpa(o); await o.E(`FOLGA=false;applyFolga();showPanel('camada');0`); const alt = () => o.p.evaluate(() => { const r = [...document.querySelectorAll('#pn-camada .row')].find((x) => x.querySelector(':scope>label+input[type=range]') && x.offsetParent); const a = r.querySelector('input').getBoundingClientRect(), b = r.querySelector('output').getBoundingClientRect(); return [r.offsetHeight, a.right <= b.left + 1]; });
  const a = await alt(); certo(a[0] <= 34 && a[1], 'não ficou em uma linha: ' + a); await o.E(`FOLGA=true;applyFolga();0`); certo((await alt())[0] > a[0], 'a preferência não mudou'); await o.E(`FOLGA=false;applyFolga();0`);
});
teste('018 nenhum texto da interface abaixo de 12 px', async (o) => {
  await limpa(o); const ruins = [];
  for (const k of await o.E('Object.keys(PANELS)')) { await o.E(`showPanel('${k}')`); await espera(30); ruins.push(...await o.p.evaluate(() => [...document.querySelectorAll('body *')].filter((x) => x.offsetParent && !x.closest('.sheet,#others') && [...x.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())).filter((x) => { const f = parseFloat(getComputedStyle(x).fontSize); return f > 0 && f < 12; }).map((x) => x.className + ' ' + x.textContent.slice(0, 30)))); }
  igual([...new Set(ruins)], []);
});
teste('018 dica mostra nome e atalho, e devolve o title', async (o) => {
  await limpa(o); await o.p.hover('[data-tool="texto"]'); await o.p.waitForSelector('.tip'); igual(await o.p.locator('.tip kbd').textContent(), 'T'); await o.p.keyboard.press('Shift'); igual(await o.p.locator('.tip').count(), 0); igual(await o.p.locator('[data-tool="texto"]').getAttribute('title'), 'Texto · T');
});
teste('018 marca de efeito alterado', async (o) => {
  await limpa(o); await o.E(`showPanel('efeitos');refreshPanels('efeitos');0`); const usado = () => o.p.evaluate(() => [...document.querySelectorAll('#pn-efeitos .sec.usado .st')].map((x) => x.textContent)); igual(await usado(), []);
  await o.E(`(()=>{const x=document.querySelector('#pn-efeitos input[id$="-dzoom"]');x.value=2;x.dispatchEvent(new Event('input',{bubbles:true}))})()`); await espera(40); igual(await usado(), ['Transformar']);
});
teste('018 excluir composição guardada pede confirmação', async (o) => {
  await limpa(o); await o.E(`LS.set('motorkv4:cartazes',JSON.stringify({Teste:serial()}));buildExportar();showPanel('exportar');(()=>{const b=document.querySelector('#pn-exportar [data-del]'),s=b.closest('.secb').querySelector('select');s.value='u:Teste';b.disabled=false;b.click()})();0`);
  certo(/Teste/.test(await o.p.locator('.ask').textContent()), 'não perguntou'); await o.p.keyboard.press('Escape'); igual(await o.E(`Object.keys(savedComps())`), ['Teste']); await o.E(`LS.set('motorkv4:cartazes','{}');0`);
});

/* v18.3: a mesa de trabalho */
teste('020 a arte ocupa a janela e nada das bordas passa por cima dela', async (o) => {
  for (const [w, h] of [[1440, 900], [1280, 720], [1024, 768]]) {
    await o.p.setViewportSize({ width: w, height: h }); await o.p.waitForTimeout(250); await o.E(`fitView();0`);
    const r = await o.p.evaluate(() => { const b = (q) => document.querySelector(q).getBoundingClientRect(), s = b('#sheet');
      return { cruza: ['.bar', '.vbar', '#toolbar', '#tl', '.wstrip', '.win.docked', '#status'].filter((q) => { const x = b(q); return x.left < s.right - 1 && x.right > s.left + 1 && x.top < s.bottom - 1 && x.bottom > s.top + 1 }),
        borda: b('.app').left === 0 && b('.stagewrap').width === innerWidth, barra: document.querySelector('.top').scrollWidth - document.querySelector('.top').clientWidth } });
    igual(r, { cruza: [], borda: true, barra: 0 }, `${w}×${h}`);
  }
});
teste('020 Exportar abre a janela de exportação e Tocar continua o mesmo depois de redesenhar a linha do tempo', async (o) => {
  await o.p.click('#exportB'); igual(await o.p.isVisible('#pn-exportar [data-go]'), true);
  igual(await o.E(`(()=>{const a=document.querySelector('#play');a.focus();renderTL();TLU.open=false;renderTL();const r=document.activeElement===a&&!!a.closest('#tl');TLU.open=true;renderTL();return r})()`), true);
  igual(await o.p.evaluate(() => document.documentElement.lang), 'pt-BR');
});
teste('019 ProRes sai com as três etiquetas de cor (Rec. 709)', async () => {
  const src = require('fs').readFileSync(require('path').join(__dirname, '../app/main.js'), 'utf8'), vf = /'-vf', '([^']+)'/.exec(src)[1], { spawnSync } = require('child_process');
  for (const k of ['color_primaries', 'color_trc', 'colorspace']) certo(vf.includes(k + '=bt709'), 'falta ' + k);
  if (spawnSync('ffprobe', ['-version']).error) return;
  const f = require('path').join(require('os').tmpdir(), 'loopy-cor-' + process.pid + '.mov');
  for (const [pf, pr] of [['yuv422p10le', '3'], ['yuva444p10le', '4']]) { /* só o filtro, sem as opções de saída: é o que o FFmpeg 9 leva em conta */
    const r = spawnSync('ffmpeg', ['-y', '-f', 'lavfi', '-i', 'color=red:s=64x64:d=0.2,format=rgba', '-vf', vf, '-c:v', 'prores_ks', '-profile:v', pr, '-pix_fmt', pf, f]); igual(r.status, 0, 'ffmpeg');
    const q = spawnSync('ffprobe', ['-v', 'error', '-show_entries', 'stream=color_space,color_transfer,color_primaries', '-of', 'csv=p=0', f]).stdout.toString().trim(); require('fs').unlinkSync(f); igual(q, 'bt709,bt709,bt709'); }
});

(async () => {
  const filtros = process.argv.slice(2), lista = testes.filter((t) => !filtros.length || filtros.some((f) => t.nome.startsWith(f)));
  const srv = http.createServer((q, r) => { r.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }); r.end(q.url === '/' ? pagina : ''); }).listen(0);
  await new Promise((r) => srv.once('listening', r)); url = `http://localhost:${srv.address().port}/`;
  browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  let falhas = 0;
  for (const t of lista) {
    const t0 = Date.now(); let o;
    try { o = await abrir(t.opt); await Promise.race([t.f(o), espera(60000).then(() => { throw new Error('passou de 60 s'); })]); if (o.erros.length) throw new Error('erro na página: ' + o.erros[0]); console.log(`✓ ${t.nome} (${((Date.now() - t0) / 1000).toFixed(1)} s)`); }
    catch (e) { falhas++; console.log(`✗ ${t.nome}\n    ${e.message.split('\n')[0]}`); }
    if (o) await o.fechar();
  }
  await browser.close(); srv.close();
  console.log(falhas ? `\n${falhas} de ${lista.length} falharam` : `\n${lista.length} testes passaram`); process.exit(falhas ? 1 : 0);
})();
