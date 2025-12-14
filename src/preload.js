// See the Electron documentation for details on how to use preload scripts:
// https://www.electronjs.org/docs/latest/tutorial/process-model#preload-scripts
const { contextBridge, ipcRenderer } = require('electron');

console.log("this is the preload script");

contextBridge.exposeInMainWorld('electronAPI', {
    chooseFolder: () => ipcRenderer.invoke('chooseFolder'),
    listPdfs: (folderPath) => ipcRenderer.invoke('listPdfs', folderPath),
    openFile: (filePath) => ipcRenderer.invoke('shell:openFile', filePath),
    readPdf: (filePath) => ipcRenderer.invoke('readFile', filePath),
});

