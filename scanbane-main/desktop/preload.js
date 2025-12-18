const { contextBridge, ipcRenderer } = require('electron');

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld(
  'api', {
  // App settings
  getSettings: () => ipcRenderer.invoke('get-settings'),
  saveSettings: (settings) => ipcRenderer.invoke('save-settings', settings),
  clearUserData: () => ipcRenderer.invoke('clear-user-data'),

  // File operations
  openFileDialog: (options) => ipcRenderer.invoke('open-file-dialog', options),
  saveFileDialog: (options) => ipcRenderer.invoke('save-file-dialog', options),

  // URL operations
  openExternal: (url) => ipcRenderer.invoke('open-external', url),

  // Scan operations
  scanFile: (filePath, endpoint) => ipcRenderer.invoke('scan-file', filePath, endpoint),

  // Listen to menu events
  onMenuScanUrl: (callback) => ipcRenderer.on('menu-scan-url', callback),
  onMenuScanFile: (callback) => ipcRenderer.on('menu-scan-file', callback),
  onMenuScanImage: (callback) => ipcRenderer.on('menu-scan-image', callback),
  onMenuSettings: (callback) => ipcRenderer.on('menu-settings', callback),
  onMenuAbout: (callback) => ipcRenderer.on('menu-about', callback),

  // Clipboard operations
  onScanClipboardUrl: (callback) => ipcRenderer.on('scan-clipboard-url', callback),
  onClipboardContent: (callback) => ipcRenderer.on('clipboard-content', callback),
  onScanResult: (callback) => ipcRenderer.on('scan-result', callback),

  // Remove event listeners
  removeAllListeners: (channel) => {
    ipcRenderer.removeAllListeners(channel);
  }
}
);

// Notify the main process that the preload script has been loaded
window.addEventListener('DOMContentLoaded', () => {
  console.log('Cygnil preload script loaded successfully');
});