const http = require('http');
const https = require('https');

http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  const temp = url.searchParams.get('temp') || '0';
  const hum  = url.searchParams.get('hum')  || '0';
  const soil = url.searchParams.get('soil') || '0';
  const pump = url.searchParams.get('pump') || '0';

  const body = JSON.stringify({
    temperature: Number(temp),
    humidity: Number(hum),
    soil: soil === '1',
    pump: pump === '1'
  });

  const options = {
    hostname: 'polyhouse-d4a6e-default-rtdb.asia-southeast1.firebasedatabase.app',
    path: '/polyhouse/sensors.json',
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': body.length
    }
  };

  const fireReq = https.request(options, (fireRes) => {
    res.writeHead(200, {'Access-Control-Allow-Origin': '*'});
    res.end('OK');
  });

  fireReq.on('error', (e) => {
    res.writeHead(500);
    res.end('Error: ' + e.message);
  });

  fireReq.write(body);
  fireReq.end();
}).listen(process.env.PORT || 3000);

console.log('Proxy running!');
