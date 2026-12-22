// 塑料权衡挑战 · 本地网页服务器（局域网共享版）
// 用法：双击「启动网页.bat」，或在终端运行 `node server.js`
// 手机/其他设备连同一个 WiFi，打开下方显示的 http://192.168.x.x:8000 即可玩
const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');
const { exec } = require('child_process');

const FILE = path.join(__dirname, 'plastic-tradeoff-game.html');
const PORT = 8000;

// 获取本机所有非内环的 IPv4 地址（即局域网 IP）
function lanIPs() {
  const list = [];
  const ifs = os.networkInterfaces();
  for (const name of Object.keys(ifs)) {
    for (const it of ifs[name]) {
      if (it.family === 'IPv4' && !it.internal) list.push(it.address);
    }
  }
  return list;
}

const server = http.createServer((req, res) => {
  fs.readFile(FILE, (err, data) => {
    if (err) {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('读取失败：未找到 plastic-tradeoff-game.html');
      return;
    }
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(data);
  });
});

server.listen(PORT, () => {
  console.log('====================================================');
  console.log('本机打开（这台电脑）：http://localhost:' + PORT);
  const ips = lanIPs();
  if (ips.length === 0) {
    console.log('未检测到局域网 IP，请确认电脑已连 WiFi / 网线。');
  }
  ips.forEach(ip => {
    console.log('手机/其他设备打开（需连同一个 WiFi）：http://' + ip + ':' + PORT);
  });
  console.log('----------------------------------------------------');
  console.log('把上面以 192.168 开头的网址发到群里，队员手机点开即可玩。');
  console.log('按 Ctrl+C 停止服务。');
  // 本机自动打开浏览器预览
  exec(`start "" "http://localhost:${PORT}"`);
});
