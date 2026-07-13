// server.js
const express = require('express');
const http = require('http');
const WebSocket = require('ws');
const MjpegConsumer = require('mjpeg-consumer');
const request = require('request');

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

// Ganti dengan IP dan Port DroidCam Laptop 1 Anda
const DROIDCAM_URL = 'http://111.222.X.X:4747/video'; 

wss.on('connection', (ws) => {
    console.log('Client monitor terhubung');
});

// Broadcast fungsi
const broadcast = (data) => {
    wss.clients.forEach((client) => {
        if (client.readyState === WebSocket.OPEN) {
            client.send(data);
        }
    });
};

// Mengambil stream dari DroidCam dan kirim ke WebSocket
const consumer = new MjpegConsumer();
request(DROIDCAM_URL).pipe(consumer).on('data', (frame) => {
    // Kirim frame buffer dalam bentuk base64 atau binary
    broadcast(frame);
});

server.listen(3000, () => {
    console.log('Server berjalan di port 3000');
});