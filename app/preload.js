// Ponte segura entre a página do Loopy e o computador: só expõe as funções de exportação.
const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('loopyNative', {
  proresStart: (o) => ipcRenderer.invoke('prores:start', o),
  proresFrame: (job, bytes) => ipcRenderer.invoke('prores:frame', job, bytes),
  proresFinish: (job) => ipcRenderer.invoke('prores:finish', job),
  proresAbort: (job) => ipcRenderer.invoke('prores:abort', job),
  ffmpegInfo: () => ipcRenderer.invoke('ffmpeg:info'),
  onOpenFile: (cb) => ipcRenderer.on('open-file', (ev, f) => cb(f)),
});
