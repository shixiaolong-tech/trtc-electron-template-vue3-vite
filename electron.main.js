// electron.main.js
const { app, BrowserWindow, shell, systemPreferences } = require('electron');
const path = require('path');

async function checkAndApplyDevicePrivilege() {
  const cameraPrivilege = systemPreferences.getMediaAccessStatus('camera');

  if (cameraPrivilege !== 'granted') {
    await systemPreferences.askForMediaAccess('camera');
  }

  const micPrivilege = systemPreferences.getMediaAccessStatus('microphone');

  if (micPrivilege !== 'granted') {
    await systemPreferences.askForMediaAccess('microphone');
  }

  const screenPrivilege = systemPreferences.getMediaAccessStatus('screen');
  console.log(screenPrivilege);
}

const createWindow = async () => {
  if (process.platform === 'darwin' || process.platform === 'win32') {
    try {
      await checkAndApplyDevicePrivilege();
    } catch (err) {
      console.error('设备权限检查异常：', err);
    }
  }

  const mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, 'electron.preload.js'),
      nodeIntegration: true,
      contextIsolation: false,
    }
  });

  if (app.isPackaged) {
    mainWindow.loadFile('dist/index.html');
  } else {
    mainWindow.loadURL('http://localhost:8080');
  }

  // Make all links open with the browser, not with current application
  mainWindow.webContents.setWindowOpenHandler((details) => {
    if (details.url) {
      if (details.url.startsWith('https:') || details.url.startsWith('http:')) {
        shell.openExternal(details.url);
      }
    }
    return { action: 'deny' };
  });
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  })
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
