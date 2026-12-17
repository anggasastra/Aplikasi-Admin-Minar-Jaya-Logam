const { app, BrowserWindow, shell } = require('electron');
const path = require('path');

const APP_ID = 'com.minarjayalogam.admin';

// Windows memakai AppUserModelID agar ikon/group taskbar konsisten.
if (process.platform === 'win32') {
  app.setAppUserModelId(APP_ID);
}

function isSafeExternalUrl(rawUrl) {
  try {
    const url = new URL(rawUrl);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1366,
    height: 820,
    minWidth: 1024,
    minHeight: 650,
    title: 'Minar Jaya Logam — Aplikasi Admin',
    autoHideMenuBar: true,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      webSecurity: true
    }
  });

  win.loadFile(path.join(__dirname, 'index.html'));

  // Link eksternal (WhatsApp, Google Maps, marketplace, dll.) dibuka di browser default.
  // Hanya http/https yang diizinkan untuk shell.openExternal.
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (isSafeExternalUrl(url)) shell.openExternal(url);
    return { action: 'deny' };
  });

  // Halaman aplikasi selalu lokal; link eksternal tetap lewat browser default.
  win.webContents.on('will-navigate', (event, url) => {
    if (!url.startsWith('file://')) event.preventDefault();
  });
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});
