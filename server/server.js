
const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {
//    res.writeHead(200, { 'Content-Type': 'text/html' });
//    res.end('<h1>Hello World!</h1>');


    console.log('A request arrived!');
    console.log('Method:', req.method);
    console.log('URL:', req.url);
	
    const filePath = path.join(__dirname, '../client/index.html');

    fs.readFile(filePath, 'utf8', (err, html) => {
        if (err) {
            res.writeHead(500);
            res.end('Server error');
            return;
        }

        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(html);
    });

});

server.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});
