import { ipcMain, webContents } from 'electron';
import dgram from 'dgram';

const PORT = 3001;
const HOST = '0.0.0.0';

export const socket = dgram.createSocket('udp4');

socket.on('listening', () => {
  const address = socket.address();
  console.log('UDP socket listening on ' + address.address + ":" + address.port);
  webContents.getAllWebContents().forEach(wc => {
    wc.send('udp-status', { running: true });
  });
});

socket.on('close', () => {
  webContents.getAllWebContents().forEach(wc => {
    wc.send('udp-status', { running: false });
  });
});

socket.on('message', message => {
  const s = message.toString();
  console.log(s);
});

export function bind() {
  if (!isSocketBound()) socket.bind(PORT, HOST);
}

function isSocketBound() {
  try {
    return socket.address().port !== 0;
  } catch (_) {
    return false;
  }
}

ipcMain.handle('get-udp-status', () => isSocketBound());