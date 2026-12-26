
const http = require('http');

const server = http.createServer((req, res) => {
    if (req.url === '/api/hello') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ message: 'Hello from Node.js!' }));
        return;
    }

    res.writeHead(404);
    res.end('Not found');
});

server.listen(3001, () => {
    console.log('Node server running at http://localhost:3001');
});
