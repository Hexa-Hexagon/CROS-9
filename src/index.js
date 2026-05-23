const os = require('os-utils');
const { app, BrowserWindow } = require('electron');
const path = require('node:path');

// Handle creating/removing shortcuts on Windows when installing/uninstalling.
if (require('electron-squirrel-startup')) {
  app.quit();
}

const createWindow = () => { 
  // Create the browser window. 
  const mainWindow = new BrowserWindow({ 
    width: 1000, 
    height: 400, 
    icon: path.join(__dirname, "images.jpg"),
    webPreferences: { 
      nodeIntegration: true,
      contextIsolation: false 
    } 
  }); 

  // and load the index.html of the app. 
  mainWindow.loadFile(path.join(__dirname, "index.html")); 

  os.cpuUsage(function(v) { 
    console.log("CPU Usage (%): " + (v * 100).toFixed(2)); 
    console.log("Mem Usage (%): " + (os.freememPercentage() * 100).toFixed(2)); 
    console.log("Total Mem (GB): " + (os.totalmem() / 1024).toFixed(2)); 
    console.log(`System: ${os.platform()}`);
  }); 
};

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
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

// Quit when all windows are closed, except on macOS.
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});