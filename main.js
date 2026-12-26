const { app, BrowserWindow } = require('electron');
app.whenReady().then(() => new BrowserWindow({ width: 720, height: 900, autoHideMenuBar: true }).loadFile('www/index.html'));
app.on('window-all-closed', () => app.quit());
