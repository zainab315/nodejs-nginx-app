const http = require('http');

const server = http.createServer((req, res) => {
    res.writeHead(200, {
        'Content-Type': 'text/html'
    });

    res.end(`
        <h1>Welcome to Node.js Application!</h1>
        <h2>Successfully Deployed on Azure VM</h2>
        <p>Running inside Docker Container</p>
    `);
}); 

server.listen(3000, '0.0.0.0', () => {
    console.log('Node.js server running on port 3000');
});
