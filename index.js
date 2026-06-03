const http = require('http');

const hostname = '127.0.0.1';
const port = 3000;

const server = http.createServer((req, res) => {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json');

    const response = {
        message: 'Hello World Backend',
        project: 'Sistem Informasi Perpustakaan Digital',
        status: 'success'
    };

    res.end(JSON.stringify(response));
});

server.listen(port, hostname, () => {
    console.log(`Server berjalan di http://${hostname}:${port}`);
});
