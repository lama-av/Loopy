// Ponte segura entre a página do Loopy e o computador: só expõe salvar, abrir e exportar.
const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('loopyNative', {
  proresStart: (o) => ipcRenderer.invoke('prores:start', o),
  proresFrame: (job, bytes) => ipcRenderer.invoke('prores:frame', job, bytes),
  proresFinish: (job) => ipcRenderer.invoke('prores:finish', job),
  proresAbort: (job) => ipcRenderer.invoke('prores:abort', job),
  saveProject: (o) => ipcRenderer.invoke('project:save', o),
  openProject: () => ipcRenderer.invoke('project:open'),
  projectOpened: (token) => ipcRenderer.invoke('project:opened', token),
  queueStart: () => ipcRenderer.invoke('queue:start'),
  queueEnd: () => ipcRenderer.invoke('queue:end'),
  ffmpegInfo: () => ipcRenderer.invoke('ffmpeg:info'),
  onOpenFile: (cb) => ipcRenderer.on('open-file', (ev, f) => cb(f)),
});
