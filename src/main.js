const { app, BrowserWindow, ipcMain, dialog, shell } = require('electron');
const path = require('path');
const fs = require('fs');

// Handle creating/removing shortcuts on Windows when installing/uninstalling.
if (require('electron-squirrel-startup')) {
  app.quit();
}

const createWindow = () => {
  // Create the browser window.
  const mainWindow = new BrowserWindow({
    width: 1100,
    height: 800,
    webPreferences: {
      preload: MAIN_WINDOW_PRELOAD_WEBPACK_ENTRY,
      //preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      contentSecurityPolicy: "default-src 'self' 'unsafe-inline' data:; connect-src 'self' ws://127.0.0.1:50242/;",
    },
    autoHideMenuBar: true,
  });

  // and load the index.html of the app.
  mainWindow.loadURL(MAIN_WINDOW_WEBPACK_ENTRY);

  // Open the DevTools.
  mainWindow.webContents.openDevTools();
};

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
app.whenReady().then(() => {
  createWindow();

  // On OS X it's common to re-create a window in the app when the
  // dock icon is clicked and there are no other windows open.
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// In this file you can include the rest of your app's specific main process
// code. You can also put them in separate files and import them here.
ipcMain.handle('chooseFolder', async() => {
  const result = await dialog.showOpenDialog({ properties: ['openDirectory']});
  if(result.canceled) return null;
  return result.filePaths[0];
});

ipcMain.handle('listPdfs', async(event,folderPath) => {
  if(!folderPath) return [];
  const resolvedPath = path.resolve(app.getAppPath(), folderPath)

  try{
    const files = await fs.promises.readdir(resolvedPath);
    const pdfFiles = files.filter(file => file.toLowerCase().endsWith(".pdf"));
    return pdfFiles.map(file => path.join(folderPath, file));
  } catch (error){
    console.error("Failed to read directory: ", error);
    throw error;
  }

});

ipcMain.handle('shell:openFile', async(_,filePath) => {
  if(!filePath) return {error: 'no path'};
  
  const res = await shell.openPath(filePath);
  return { result: res };
})

ipcMain.handle('readFile', async(event,filePath) => {
  if(!filePath) return {error: 'no path'};
  const stream = fs.createReadStream(filePath);

  try {
    const bufferlist = [];

    for await (const chunk of stream){
      bufferlist.push(chunk);
    }

    console.log('Finished reading file.');
    const data = Buffer.concat(bufferlist);
    return data;

  } catch (err) {
    return { error: err.message };
  }
})