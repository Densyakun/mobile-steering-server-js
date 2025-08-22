const dgram = require('dgram');

const PORT = 3001;
const HOST = '0.0.0.0';

export const socket = dgram.createSocket('udp4');

socket.on('listening', () => {
  const address = socket.address();
  console.log('UDP socket listening on ' + address.address + ":" + address.port);
});

socket.on('message', (message, remote) => {
  console.log(remote.address + ':' + remote.port + ' - ' + message);
});

export function bind() {
  socket.bind(PORT, HOST);
}