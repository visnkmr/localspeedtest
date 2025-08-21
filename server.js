const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Generate test data of specified size in bytes
function generateTestData(sizeInBytes) {
    const chunkSize = 1024 * 1024; // 1MB chunks
    const chunks = Math.ceil(sizeInBytes / chunkSize);
    let data = '';

    // Use a repeating pattern to generate data efficiently
    const pattern = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
    const patternLength = pattern.length;

    for (let i = 0; i < chunks; i++) {
        const remainingBytes = sizeInBytes - (i * chunkSize);
        const bytesToGenerate = Math.min(chunkSize, remainingBytes);

        for (let j = 0; j < bytesToGenerate; j++) {
            data += pattern[j % patternLength];
        }
    }

    return data;
}

// Download test endpoint - serves test data
app.get('/downloading', (req, res) => {
    const size = parseInt(req.query.size) || 1024 * 1024; // Default 1MB
    const data = generateTestData(size);

    res.setHeader('Content-Type', 'application/octet-stream');
    res.setHeader('Content-Length', size);
    res.setHeader('Cache-Control', 'no-cache');
    res.send(data);
});

// Upload test endpoint - accepts POST data
app.post('/upload', (req, res) => {
    const receivedBytes = req.body ? Buffer.byteLength(JSON.stringify(req.body)) : 0;

    res.json({
        success: true,
        receivedBytes: receivedBytes,
        timestamp: Date.now()
    });
});

// Ping test endpoint - measures latency
app.get('/ping', (req, res) => {
    res.json({
        timestamp: Date.now(),
        serverTime: new Date().toISOString()
    });
});

// Serve static files (HTML frontend)
app.use(express.static('public'));

// Root endpoint serves the HTML frontend
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/public/index.html');
});

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({ status: 'OK', timestamp: Date.now() });
});

app.listen(PORT, '0.0.0.0', () => {
    // Get network interfaces to show available IPs
    const os = require('os');
    const networkInterfaces = os.networkInterfaces();
    const ips = [];
    const internalIps = [];

    Object.keys(networkInterfaces).forEach((interfaceName) => {
        networkInterfaces[interfaceName].forEach((interfaceInfo) => {
            if (interfaceInfo.family === 'IPv4') {
                if (interfaceInfo.internal) {
                    internalIps.push(interfaceInfo.address);
                } else {
                    ips.push(interfaceInfo.address);
                }
            }
        });
    });

    console.log(`OpenSpeedTest Clone server running on:`);
    console.log(`  - Local: http://localhost:${PORT}`);
    console.log(`  - Local: http://127.0.0.1:${PORT}`);

    if (internalIps.length > 0) {
        internalIps.forEach(ip => {
            console.log(`  - Internal: http://${ip}:${PORT}`);
        });
    }

    if (ips.length > 0) {
        ips.forEach(ip => {
            console.log(`  - LAN:     http://${ip}:${PORT}`);
        });
    }

    console.log(`\n🔧 Troubleshooting USB Tethering:`);
    console.log(`  1. Make sure phone and computer are connected via USB`);
    console.log(`  2. Enable USB tethering on your phone`);
    console.log(`  3. Check if both devices show the same network (usually 192.168.42.x)`);
    console.log(`  4. Try accessing: http://192.168.42.1:${PORT} (common USB tether IP)`);
    console.log(`  5. If firewall is blocking, temporarily disable it`);

    console.log(`\nEndpoints available:`);
    console.log(`  - GET  /downloading?size=<bytes> - Download test`);
    console.log(`  - POST /upload - Upload test`);
    console.log(`  - GET  /ping - Ping test`);
    console.log(`  - GET  /health - Health check`);
});

module.exports = app;