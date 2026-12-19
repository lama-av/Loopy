// Loopy v13 — app local. Abre o mesmo motor/index.html e grava ProRes chamando o FFmpeg do computador.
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
  try { const text = fs.readFileSync(p, 'utf8'); mainWin.webContents.send('open-file', { name: path.basename(p), text }); } catch (e) {}
}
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
  const { canceled, filePath } = await dialog.showSaveDialog(win, {
    title: 'Salvar ProRes', defaultPath: o.name || 'loopy.mov', filters: [{ name: 'QuickTime ProRes', extensions: ['mov'] }],
  });
  if (canceled || !filePath) return null;
  const alpha = !!o.alpha;
  const profile = alpha ? '4' : ({ proxy: '0', lt: '1', '422': '2', hq: '3' }[o.profile] || '3');
  const args = ['-hide_banner', '-y', '-f', 'image2pipe', '-c:v', 'png', '-framerate', String(o.fps || 30), '-i', '-',
    '-c:v', 'prores_ks', '-profile:v', profile, '-vendor', 'apl0',
    '-pix_fmt', alpha ? 'yuva444p10le' : 'yuv422p10le', filePath];
  const p = spawn(FFMPEG, args, { stdio: ['pipe', 'ignore', 'pipe'] });
  const id = nextId++;
  const job = { p, filePath, err: '', done: null };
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
  if (r.ok) shell.showItemInFolder(r.path);
  return r;
});

ipcMain.handle('prores:abort', (ev, id) => {
  const job = jobs.get(id); if (!job) return false;
  try { job.p.kill(); fs.rmSync(job.filePath, { force: true }); } catch (e) {}
  jobs.delete(id); return true;
});

app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());
