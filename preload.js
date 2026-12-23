const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('studio', {
  connectOBS: (config) => ipcRenderer.invoke('obs:connect', config),
  disconnectOBS: () => ipcRenderer.invoke('obs:disconnect'),
  onOBSStatus: (fn) => { ipcRenderer.on('obs:status', (_, data) => fn(data)); },
  getOBSInputs: () => ipcRenderer.invoke('obs:inputs'),
  applyOBSFilters: (payload) => ipcRenderer.invoke('obs:apply', payload),
  backup: (name) => ipcRenderer.invoke('obs:backup', name),
  restore: (payload) => ipcRenderer.invoke('obs:restore', payload),
  setShortcuts: (config) => ipcRenderer.invoke('shortcuts:set',config),
  onShortcut: (fn) => { ipcRenderer.on('shortcuts:action', (_, action) => fn(action)); },
  deckStart:()=>ipcRenderer.invoke('deck:start'),
  deckStop:()=>ipcRenderer.invoke('deck:stop'),
  deckList:list=>ipcRenderer.send('deck:list',list),
  deckAck:(id,ok)=>ipcRenderer.send('deck:ack',id,ok),
  onDeckAction:fn=>ipcRenderer.on('deck:action',(_,data)=>fn(data)),
  checkUpdate:()=>ipcRenderer.invoke('updates:check'),
  installUpdate:()=>ipcRenderer.invoke('updates:install'),
  onUpdate:fn=>ipcRenderer.on('updates:status',(_,data)=>fn(data)),
  version: '2.0.0-beta.3'
});
