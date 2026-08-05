const http = require('http'), net = require('net');
const port = process.env.PORT || 8080;
const greeting = process.env.GREETING || '(no env injected)';
function checkRedis(cb){ const s = net.connect(6379, 'redis'); s.setTimeout(1000);
  s.on('connect', () => { s.end(); cb('up'); });
  s.on('error', () => cb('down')); s.on('timeout', () => { s.destroy(); cb('timeout'); }); }
http.createServer((req, res) => { checkRedis(r => {
  res.writeHead(200, {'Content-Type':'text/html; charset=utf-8'});
  res.end('<h1>BB Cloud — multi-service via pipeline</h1><p>GREETING env = <b>'+greeting+'</b></p><p>redis service: <b>'+r+'</b></p>');
}); }).listen(port, () => console.log('web on ' + port));
