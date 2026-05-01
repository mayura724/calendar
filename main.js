const { app, BrowserWindow } = require('electron');

function createWindow() {
  const win = new BrowserWindow({
    width: 300,
    height: 288
  });

  win.loadFile('index.html');

  // Open DevTools to see errors
  win.webContents.openDevTools();
}

app.whenReady().then(createWindow);