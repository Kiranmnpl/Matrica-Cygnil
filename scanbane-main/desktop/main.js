const { app, BrowserWindow, ipcMain, dialog, shell, Menu, Tray, clipboard } = require('electron');
const path = require('path');
const fs = require('fs');
const url = require('url');
const axios = require('axios');
const FormData = require('form-data');
const { autoUpdater } = require('electron-updater');
const log = require('electron-log');
const Store = require('electron-store');
const chokidar = require('chokidar');

// Configure logging
log.transports.file.level = 'info';
log.info('Application starting...');

// Initialize settings store
const store = new Store({
  schema: {
    serverUrl: {
      type: 'string',
      default: 'https://api.cygnil.com'
    },
    autoScan: {
      type: 'boolean',
      default: true
    },
    theme: {
      type: 'string',
      enum: ['light', 'dark', 'system'],
      default: 'system'
    },
    userToken: {
      type: 'string',
      default: ''
    },
    licenseKey: {
      type: 'string',
      default: ''
    }
  }
});

// Keep a global reference of the window object to avoid garbage collection
let mainWindow;
let tray = null;
let isQuitting = false;

function createWindow() {
  // Create the browser window
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 800,
    minHeight: 600,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js'),
      spellcheck: true,
      sandbox: false
    },
    icon: path.join(__dirname, 'assets/icons/png/icon.png'),
    show: false, // Don't show until ready-to-show
    backgroundColor: '#121212'
  });

  // Load the app - either from a local dev server or the built files
  const startUrl = process.env.ELECTRON_START_URL || url.format({
    pathname: path.join(__dirname, 'renderer/index.html'),
    protocol: 'file:',
    slashes: true
  });

  mainWindow.loadURL(startUrl);

  // Show window when ready
  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
    checkForUpdates();
  });

  // Handle window closed
  mainWindow.on('closed', () => {
    mainWindow = null;
  });

  // Handle close event
  mainWindow.on('close', (event) => {
    if (!isQuitting) {
      event.preventDefault();
      mainWindow.hide();
      return false;
    }
    return true;
  });

  // Create application menu
  createMenu();
}

// Create system tray
function createTray() {
  tray = new Tray(path.join(__dirname, 'assets/icons/png/icon.png'));

  const contextMenu = Menu.buildFromTemplate([
    { label: 'Open Cygnil', click: () => mainWindow.show() },
    { type: 'separator' },
    { label: 'Scan Clipboard', click: () => scanClipboard() },
    { type: 'separator' },
    {
      label: 'Quit', click: () => {
        isQuitting = true;
        app.quit();
      }
    }
  ]);

  tray.setToolTip('Cygnil Security');
  tray.setContextMenu(contextMenu);

  tray.on('click', () => {
    if (mainWindow) {
      if (mainWindow.isVisible()) {
        mainWindow.hide();
      } else {
        mainWindow.show();
      }
    }
  });
}

// Create application menu
function createMenu() {
  const template = [
    {
      label: 'File',
      submenu: [
        {
          label: 'Scan URL',
          accelerator: 'CmdOrCtrl+U',
          click: () => mainWindow.webContents.send('menu-scan-url')
        },
        {
          label: 'Scan File',
          accelerator: 'CmdOrCtrl+F',
          click: () => mainWindow.webContents.send('menu-scan-file')
        },
        {
          label: 'Scan Image',
          accelerator: 'CmdOrCtrl+I',
          click: () => mainWindow.webContents.send('menu-scan-image')
        },
        { type: 'separator' },
        {
          label: 'Settings',
          accelerator: 'CmdOrCtrl+,',
          click: () => mainWindow.webContents.send('menu-settings')
        },
        { type: 'separator' },
        {
          label: 'Exit',
          accelerator: 'CmdOrCtrl+Q',
          click: () => {
            isQuitting = true;
            app.quit();
          }
        }
      ]
    },
    {
      label: 'Edit',
      submenu: [
        { role: 'undo' },
        { role: 'redo' },
        { type: 'separator' },
        { role: 'cut' },
        { role: 'copy' },
        { role: 'paste' },
        { role: 'delete' },
        { type: 'separator' },
        { role: 'selectAll' }
      ]
    },
    {
      label: 'View',
      submenu: [
        { role: 'reload' },
        { role: 'forceReload' },
        { role: 'toggleDevTools' },
        { type: 'separator' },
        { role: 'resetZoom' },
        { role: 'zoomIn' },
        { role: 'zoomOut' },
        { type: 'separator' },
        { role: 'togglefullscreen' }
      ]
    },
    {
      label: 'Help',
      submenu: [
        {
          label: 'Documentation',
          click: async () => {
            await shell.openExternal('https://docs.cygnil.com');
          }
        },
        {
          label: 'Report Issue',
          click: async () => {
            await shell.openExternal('https://support.cygnil.com');
          }
        },
        { type: 'separator' },
        {
          label: 'Check for Updates',
          click: () => {
            checkForUpdates(true);
          }
        },
        { type: 'separator' },
        {
          label: 'About Cygnil',
          click: () => mainWindow.webContents.send('menu-about')
        }
      ]
    }
  ];

  const menu = Menu.buildFromTemplate(template);
  Menu.setApplicationMenu(menu);
}

// Check for updates
function checkForUpdates(showNoUpdatesDialog = false) {
  if (process.env.NODE_ENV === 'development') {
    log.info('Update check skipped in development mode');
    return;
  }

  autoUpdater.checkForUpdates();

  if (showNoUpdatesDialog) {
    autoUpdater.on('update-not-available', () => {
      dialog.showMessageBox(mainWindow, {
        type: 'info',
        title: 'No Updates Available',
        message: 'You are using the latest version of Cygnil.',
        buttons: ['OK']
      });
    });
  }
}

// Set up auto-updater events
autoUpdater.on('checking-for-update', () => {
  log.info('Checking for updates...');
});

autoUpdater.on('update-available', (info) => {
  log.info('Update available:', info);

  dialog.showMessageBox(mainWindow, {
    type: 'info',
    title: 'Update Available',
    message: `A new version (${info.version}) of Cygnil is available.`,
    detail: 'The update will be downloaded in the background and installed on restart.',
    buttons: ['OK']
  });
});

autoUpdater.on('update-downloaded', (info) => {
  log.info('Update downloaded:', info);

  dialog.showMessageBox(mainWindow, {
    type: 'info',
    title: 'Update Ready',
    message: 'A new version of Cygnil has been downloaded.',
    detail: 'It will be installed when you restart the application.',
    buttons: ['Restart Now', 'Later'],
    defaultId: 0
  }).then((returnValue) => {
    if (returnValue.response === 0) {
      isQuitting = true;
      autoUpdater.quitAndInstall();
    }
  });
});

autoUpdater.on('error', (err) => {
  log.error('AutoUpdater error:', err);
});

// Function to scan clipboard contents
async function scanClipboard() {
  const clipboardText = clipboard.readText();
  if (!clipboardText) return;

  // Check if the clipboard contains a URL
  const urlRegex = /https?:\/\/[^\s]+/;
  if (urlRegex.test(clipboardText)) {
    mainWindow.webContents.send('scan-clipboard-url', clipboardText);
    return;
  }

  // Otherwise just inform the renderer
  mainWindow.webContents.send('clipboard-content', clipboardText);
}

// Monitor Downloads folder
function startDownloadsWatcher() {
  const downloadsPath = app.getPath('downloads');
  log.info(`Starting file system watcher on: ${downloadsPath}`);

  const watcher = chokidar.watch(downloadsPath, {
    ignored: /(^|[\/\\])\../, // ignore dotfiles
    persistent: true,
    ignoreInitial: true, // Don't scan existing files on startup
    depth: 0 // Only watch the downloads folder itself, not subdirectories
  });

  watcher
    .on('add', async path => {
      log.info(`File ${path} has been added`);
      if (mainWindow) {
        mainWindow.webContents.send('new-file-detected', path);

        // Optional: Trigger automatic scan if enabled
        if (store.get('autoScan')) {
          log.info('Auto-scan triggered for:', path);
          try {
            // Default to full scan endpoint
            const result = await performFileScan(path, '/api/scan/file');
            mainWindow.webContents.send('scan-result', { path, result });

            // Notify user via native notification if dangerous
            if (result && result.threatType) {
              dialog.showMessageBox(mainWindow, {
                type: 'warning',
                title: 'Threat Detected',
                message: `A threat was detected in ${path.split('/').pop()}`,
                detail: `Type: ${result.threatType}\nAction: Blocked/Quarantined`,
                buttons: ['OK']
              });
            }
          } catch (error) {
            log.error('Auto-scan failed:', error);
          }
        }
      }
    })
    .on('error', error => log.error(`Watcher error: ${error}`));
}

// Reusable scan function
async function performFileScan(filePath, endpoint) {
  try {
    const formData = new FormData();
    formData.append('file', fs.createReadStream(filePath));

    const serverUrl = store.get('serverUrl');
    const userToken = store.get('userToken');

    const response = await axios.post(`${serverUrl}${endpoint}`, formData, {
      headers: {
        ...formData.getHeaders(),
        'Authorization': `Bearer ${userToken}`
      },
      maxContentLength: Infinity,
      maxBodyLength: Infinity
    });

    return response.data;
  } catch (error) {
    log.error('Error scanning file:', error);
    throw new Error(error.response?.data?.message || error.message);
  }
}

// Register IPC handlers
function setupIPC() {
  // Get settings
  ipcMain.handle('get-settings', () => {
    return {
      serverUrl: store.get('serverUrl'),
      autoScan: store.get('autoScan'),
      theme: store.get('theme'),
      userToken: store.get('userToken'),
      licenseKey: store.get('licenseKey')
    };
  });

  // Save settings
  ipcMain.handle('save-settings', (event, settings) => {
    for (const [key, value] of Object.entries(settings)) {
      store.set(key, value);
    }
    return true;
  });

  // Clear user data
  ipcMain.handle('clear-user-data', () => {
    store.set('userToken', '');
    return true;
  });

  // Open file dialog
  ipcMain.handle('open-file-dialog', async (event, options) => {
    const result = await dialog.showOpenDialog(mainWindow, options);
    return result;
  });

  // Open save dialog  
  ipcMain.handle('save-file-dialog', async (event, options) => {
    const result = await dialog.showSaveDialog(mainWindow, options);
    return result;
  });

  // Open URL in external browser
  ipcMain.handle('open-external', async (event, url) => {
    await shell.openExternal(url);
    return true;
  });

  // Scan file through the API
  // Scan file through the API
  ipcMain.handle('scan-file', async (event, filePath, endpoint) => {
    return await performFileScan(filePath, endpoint);
  });
}

// App ready event handler
app.whenReady().then(() => {
  log.info('Application ready');

  createWindow();
  createTray();
  setupIPC();
  startDownloadsWatcher();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    } else {
      mainWindow.show();
    }
  });
});

// App will quit event handler
app.on('will-quit', () => {
  log.info('Application will quit');
});

// Window all closed event handler
app.on('window-all-closed', () => {
  log.info('All windows closed');
  if (process.platform !== 'darwin') {
    isQuitting = true;
    app.quit();
  }
});

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  log.error('Uncaught exception:', error);

  dialog.showErrorBox(
    'Error in Cygnil',
    `An unexpected error occurred: ${error.message}\n\nThe application will continue running, but please report this issue.`
  );
});