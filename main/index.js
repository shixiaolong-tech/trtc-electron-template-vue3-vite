// electron.main.js
const { app, BrowserWindow, shell, systemPreferences } = require('electron');
const path = require('path');

console.log('[main]process.env.NODE_ENV:', process.env.NODE_ENV, __DEV__);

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

let mainWindow;
let preloadWatcher;

const createWindow = async () => {
  if (process.platform === 'darwin' || process.platform === 'win32') {
    try {
      await checkAndApplyDevicePrivilege();
    } catch (err) {
      console.error('Device privilege error', err);
    }
  }

  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, '../preload/index.js'),
      nodeIntegration: true,
      contextIsolation: false,
    }
  });

  // 🔥 Development-only code (wrapped in __DEV__ flag)
  // 🔥 Only set up chokidar in development
  if (__DEV__) {
    // Dynamically import chokidar (avoids production bundling)
    const chokidar = require('chokidar');

    // Watch for changes in the bundled preload script
    preloadWatcher = chokidar.watch(path.join(__dirname, '../preload/index.js'));

    preloadWatcher.on('change', () => {
      console.log('Preload script changed — reloading window......');
      mainWindow.reload(); // Reload the renderer to apply new preload
    });
  }

  if (app.isPackaged) {
    mainWindow.loadFile(path.join(__dirname, '../renderer/index.html'));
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
};

app.on('will-quit', () => {
  if (__DEV__ && preloadWatcher) {
    preloadWatcher.close();
  }
});

app.whenReady().then(() => {
  createWindow();
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});
