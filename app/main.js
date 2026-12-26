// Loopy: app local. Abre o mesmo motor-kv/index.html, salva o projeto direto no arquivo e grava ProRes com o FFmpeg do computador.
const { app, BrowserWindow, ipcMain, dialog, shell } = require('electron');
const { spawn, spawnSync } = require('child_process');
const path = require('path');
const fs = require('fs');

// FFmpeg: variável LOOPY_FFMPEG, depois o PATH do sistema.
const FFMPEG = process.env.LOOPY_FFMPEG || 'ffmpeg';
const jobs = new Map();
let mainWin = null;
// Arquivo .motorkv.json aberto com dois cliques: o Windows passa o caminho na linha de comando.
const fileFromArgs = (argv) => argv.slice(1).find((a) => /\.json$/i.test(a) && fs.existsSync(a)) || null;
let pendingFile = fileFromArgs(process.argv);
function sendFile(p) {
  if (!p || !mainWin) return;
  try { mainWin.webContents.send('open-file', readProject(p)); } catch (e) { dialog.showErrorBox('Não deu para abrir o projeto', e.message); }
}
// Projeto: a página nunca informa um caminho. Quem lê e escolhe é o programa; a página devolve só um código
// dizendo "este abriu bem", e aí o Ctrl+S passa a gravar nesse arquivo.
let projectPath = null;
const opened = new Map();
let nextToken = 1;
function readProject(p) {
  const token = nextToken++;
  const text = fs.readFileSync(p, 'utf8');
  opened.set(token, p);
  return { name: path.basename(p), text, token };
}
const FILTERS = [{ name: 'Projeto do Loopy', extensions: ['motorkv.json', 'json'] }];
ipcMain.handle('project:opened', (ev, token) => { projectPath = opened.get(token) || null; opened.delete(token); });
ipcMain.handle('project:open', async (ev) => {
  const { canceled, filePaths } = await dialog.showOpenDialog(BrowserWindow.fromWebContents(ev.sender), { title: 'Abrir projeto', properties: ['openFile'], filters: FILTERS });
  return canceled || !filePaths[0] ? null : readProject(filePaths[0]);
});
ipcMain.handle('project:save', async (ev, o) => {
  let p = projectPath;
  if (!p || o.as) {
    const r = await dialog.showSaveDialog(BrowserWindow.fromWebContents(ev.sender), { title: 'Salvar projeto', defaultPath: p || path.join(lastDir(), path.basename(String(o.name || 'projeto.motorkv.json'))), filters: FILTERS });
    if (r.canceled || !r.filePath) return { canceled: true };
    p = /\.json$/i.test(r.filePath) ? r.filePath : r.filePath + '.motorkv.json';
  }
  // Grava ao lado e troca no fim: se faltar luz ou espaço no meio, o arquivo anterior continua inteiro.
  const tmp = p + '.tmp';
  try { fs.writeFileSync(tmp, String(o.text)); fs.renameSync(tmp, p); } catch (e) { try { fs.rmSync(tmp, { force: true }); } catch (_) {} return { ok: false, err: e.message }; }
  projectPath = p; setLastDir(p);
  return { ok: true, path: p };
});
// Fila: pergunta a pasta uma vez e grava tudo nela, sem uma janela por arquivo.
let queueDir = null;
// Última pasta em que algo foi salvo; fica guardada entre uma abertura e outra.
const DIRF = () => path.join(app.getPath('userData'), 'ultima-pasta.txt');
const lastDir = () => { try { const d = fs.readFileSync(DIRF(), 'utf8'); if (fs.existsSync(d)) return d; } catch (e) {} return app.getPath('documents'); };
const setLastDir = (file) => { try { fs.writeFileSync(DIRF(), path.dirname(file)); } catch (e) {} };
const freePath = (dir, name) => { const f = path.parse(path.basename(name)); let p = path.join(dir, f.base); for (let i = 2; fs.existsSync(p); i++) p = path.join(dir, `${f.name}-${i}${f.ext}`); return p; };
ipcMain.handle('queue:start', async (ev) => {
  const { canceled, filePaths } = await dialog.showOpenDialog(BrowserWindow.fromWebContents(ev.sender), { title: 'Pasta para os arquivos da fila', properties: ['openDirectory', 'createDirectory'] });
  queueDir = canceled ? null : filePaths[0] || null;
  return !!queueDir;
});
ipcMain.handle('queue:end', () => { if (queueDir) shell.openPath(queueDir); queueDir = null; });
// Uma janela só: abrir outro arquivo com o app aberto manda pra janela que já existe.
if (!app.requestSingleInstanceLock()) app.quit();
app.on('second-instance', (ev, argv) => { const p = fileFromArgs(argv); if (mainWin) { if (mainWin.isMinimized()) mainWin.restore(); mainWin.focus(); } sendFile(p); });
let nextId = 1;

function enginePath() {
  const packed = path.join(process.resourcesPath || '', 'motor-kv', 'index.html');
  return fs.existsSync(packed) ? packed : path.join(__dirname, '..', 'motor-kv', 'index.html');
}

function createWindow() {
  const win = mainWin = new BrowserWindow({
    icon: path.join(__dirname, 'build', 'icon.png'), width: 1600, height: 1000, backgroundColor: '#e6e8e1', title: 'Loopy',
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false, sandbox: true },
  });
  win.setMenuBarVisibility(false);
  win.webContents.session.on('will-download', (ev, item) => { 
    if (queueDir) return item.setSavePath(freePath(queueDir, item.getFilename()));
    // Exportação avulsa: janela de salvar do sistema, já na última pasta usada.
    const ext = path.extname(item.getFilename()).slice(1);
    item.setSaveDialogOptions({ title: 'Salvar arquivo', defaultPath: path.join(lastDir(), item.getFilename()), filters: ext ? [{ name: ext.toUpperCase(), extensions: [ext] }] : [] });
    item.once('done', (e, st) => { if (st === 'completed') setLastDir(item.getSavePath()); });
  });
  win.loadFile(enginePath());
  win.webContents.on('did-finish-load', () => { setTimeout(() => { sendFile(pendingFile); pendingFile = null; }, 1200); });
  // Links externos abrem no navegador, não dentro do app.
  win.webContents.setWindowOpenHandler(({ url }) => { if (/^https:/.test(url)) shell.openExternal(url); return { action: 'deny' }; });
}

ipcMain.handle('ffmpeg:info', () => {
  const r = spawnSync(FFMPEG, ['-hide_banner', '-version'], { encoding: 'utf8' });
  return r.error ? { ok: false, err: String(r.error.message) } : { ok: true, version: (r.stdout || '').split('\n')[0] };
});

ipcMain.handle('prores:start', async (ev, o) => {
  const win = BrowserWindow.fromWebContents(ev.sender);
  const name = path.basename(String(o.name || 'loopy.mov')), fromQueue = !!queueDir;
  const { canceled, filePath } = fromQueue ? { filePath: freePath(queueDir, name) } : await dialog.showSaveDialog(win, {
    title: 'Salvar ProRes', defaultPath: path.join(lastDir(), name), filters: [{ name: 'QuickTime ProRes', extensions: ['mov'] }],
  });
  if (canceled || !filePath) return null;
  if (!fromQueue) setLastDir(filePath);
  const alpha = !!o.alpha;
  const profile = alpha ? '4' : ({ proxy: '0', lt: '1', '422': '2', hq: '3' }[o.profile] || '3');
  const args = ['-hide_banner', '-y', '-f', 'image2pipe', '-c:v', 'png', '-framerate', String(o.fps || 30), '-i', '-',
    '-c:v', 'prores_ks', '-profile:v', profile, '-vendor', 'apl0',
    '-pix_fmt', alpha ? 'yuva444p10le' : 'yuv422p10le',
    // Converte e etiqueta como Rec. 709; sem isso o Premiere e o Resolve mostram a cor deslocada.
    '-vf', 'scale=out_color_matrix=bt709:out_range=tv,setparams=range=tv:color_primaries=bt709:color_trc=bt709:colorspace=bt709', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', filePath];
  const p = spawn(FFMPEG, args, { stdio: ['pipe', 'ignore', 'pipe'] });
  const id = nextId++;
  const job = { p, filePath, fromQueue, err: '', done: null };
  p.stderr.on('data', (d) => { job.err = (job.err + d.toString()).slice(-4000); });
  // Se o FFmpeg fechar no meio, o pipe dá erro: guarda em vez de derrubar o app.
  p.stdin.on('error', (e) => { job.pipeErr = e.message; });
  job.done = new Promise((res) => {
    p.on('error', (e) => res({ ok: false, err: 'Não achei o FFmpeg (' + e.message + '). Instale ou defina LOOPY_FFMPEG.' }));
    p.on('close', (code) => res(code === 0 ? { ok: true, path: filePath } : { ok: false, err: job.err.split('\n').slice(-4).join(' ') }));
  });
  jobs.set(id, job);
  return id;
});

ipcMain.handle('prores:frame', (ev, id, bytes) => new Promise((res, rej) => {
  const job = jobs.get(id);
  if (!job) return rej(new Error('exportação não encontrada'));
  const st = job.p.stdin;
  if (st.destroyed || job.p.exitCode !== null || job.pipeErr) return rej(new Error('o FFmpeg parou: ' + (job.err.split('\n').slice(-3).join(' ') || job.pipeErr || 'sem detalhes')));
  const buf = Buffer.from(bytes);
  if (st.write(buf)) return res(true);
  const done = (ok, e) => { st.off('drain', onDrain); st.off('close', onClose); st.off('error', onErr); ok ? res(true) : rej(e); };
  const onDrain = () => done(true), onClose = () => done(false, new Error('o FFmpeg fechou durante a exportação')), onErr = (e) => done(false, e);
  st.once('drain', onDrain); st.once('close', onClose); st.once('error', onErr);
}));

ipcMain.handle('prores:finish', async (ev, id) => {
  const job = jobs.get(id); if (!job) return { ok: false, err: 'exportação não encontrada' };
  job.p.stdin.end(); const r = await job.done; jobs.delete(id);
  if (r.ok && !job.fromQueue) shell.showItemInFolder(r.path);
  return r;
});

ipcMain.handle('prores:abort', async (ev, id) => {
  const job = jobs.get(id); if (!job) return false;
  jobs.delete(id);
  // o Windows só deixa apagar o arquivo pela metade depois que o FFmpeg fechou
  // SIGKILL: com o sinal comum, um FFmpeg que ainda não recebeu quadros fica vivo e, ao fechar o app, esvazia o arquivo exportado depois
  try { job.p.stdin.destroy(); job.p.kill('SIGKILL'); await Promise.race([job.done, new Promise((r) => setTimeout(r, 4000))]); fs.rmSync(job.filePath, { force: true, maxRetries: 5, retryDelay: 200 }); } catch (e) {}
  return true;
});

app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());
