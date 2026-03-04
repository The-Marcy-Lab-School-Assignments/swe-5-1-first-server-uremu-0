// server.js

// the port I used was 8083 instead of 8080.

const http = require('node:http');

function sendJson(res, statusCode, payload) {
    const body = JSON.stringify(payload);
    res.writeHead(statusCode, { 'Content-Type': 'application/json' });
    res.end(body);
}

function sendText(res, statusCode, text) {
    res.writeHead(statusCode, { 'Content-Type': 'text/plain' });
    res.end(text);
}

function rollDie() {
    // integer 1..6
    return Math.floor(Math.random() * 6) + 1;
}

const server = http.createServer((req, res) => {
    // Step 3 — Log every request
    console.log(`${req.method} ${req.url} ${new Date().toISOString()}`);

    const { pathname, searchParams } = new URL(req.url, 'http://localhost:8080');

    // Step 2 — Add routes
    if (req.method === 'GET' && pathname === '/') {
        sendText(res, 200, 'Welcome! Try /api/joke or /api/rollDie');
        return;
    }

    if (req.method === 'GET' && pathname === '/api/joke') {
        sendJson(res, 200, {
            setup: 'Why do programmers prefer dark mode?',
            punchline: 'Because light attracts bugs.',
        });
        return;
    }

    if (req.method === 'GET' && pathname === '/api/rollDie') {
        const quantityRaw = searchParams.get('quantity');
        const quantityParsed = parseInt(quantityRaw, 10);


        const quantity = Number.isFinite(quantityParsed) && quantityParsed > 0 ? quantityParsed : 1;

        const rolls = Array.from({ length: quantity }, () => rollDie());
        sendJson(res, 200, { rolls });
        return;
    }

    // Fallback — all other routes
    sendJson(res, 404, { error: 'Not found' });
});

// Step 1 — Create the server
server.listen(8083, () => {
    console.log('Server listening on http://localhost:8083');
});


