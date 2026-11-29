// Buffet Board para Linux — abre o app do site numa janela própria.
// Homenagem ao primeiro servidor do Buffet Board: um PC com Linux.
const { app, BrowserWindow, shell } = require('electron');
const URL_APP = 'https://buffetboard.com.br/gerador.html?app=linux';
function criar() {
  const w = new BrowserWindow({
    width: 1200, height: 800, minWidth: 380, minHeight: 600,
    title: 'Buffet Board', icon: __dirname + '/build/icon.png',
    backgroundColor: '#1C1510', autoHideMenuBar: true
  });
  w.loadURL(URL_APP);
  // links de fora (WhatsApp, pagamento, Play Store) abrem no navegador
  w.webContents.setWindowOpenHandler(({ url }) => {
    if (!url.startsWith('https://buffetboard.com.br')) { shell.openExternal(url); return { action: 'deny' }; }
    return { action: 'allow' };
  });
}
app.whenReady().then(criar);
app.on('window-all-closed', () => app.quit());
