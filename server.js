const express = require('express');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

const GREEN_API_URL = 'https://api.green-api.com';

async function makeGreenApiRequest(idInstance, apiToken, method, endpoint, data = null) {
    try {
        const url = `${GREEN_API_URL}/waInstance${idInstance}/${endpoint}/${apiToken}`;
        
        const config = {
            method: method,
            url: url,
            headers: {
                'Content-Type': 'application/json'
            }
        };

        if (data) {
            config.data = data;
        }

        const response = await axios(config);
        return { success: true, data: response.data };
    } catch (error) {
        console.error(`GREEN-API Error [${endpoint}]:`, error.response?.data || error.message);
        return {
            success: false,
            error: error.response?.data || { message: error.message }
        };
    }
}

app.get('/api/health', (req, res) => {
    res.json({
        status: 'OK',
        timestamp: new Date().toISOString(),
        service: 'GREEN-API Proxy Server'
    });
});

app.post('/api/getSettings', async (req, res) => {
    const { idInstance, apiToken } = req.body;

    if (!idInstance || !apiToken) {
        return res.status(400).json({
            success: false,
            error: 'idInstance and apiToken are required'
        });
    }

    const result = await makeGreenApiRequest(idInstance, apiToken, 'GET', 'getSettings');
    res.json(result);
});

app.post('/api/getStateInstance', async (req, res) => {
    const { idInstance, apiToken } = req.body;

    if (!idInstance || !apiToken) {
        return res.status(400).json({
            success: false,
            error: 'idInstance and apiToken are required'
        });
    }

    const result = await makeGreenApiRequest(idInstance, apiToken, 'GET', 'getStateInstance');
    res.json(result);
});

app.post('/api/sendMessage', async (req, res) => {
    const { idInstance, apiToken, phoneNumber, message } = req.body;

    if (!idInstance || !apiToken || !phoneNumber || !message) {
        return res.status(400).json({
            success: false,
            error: 'idInstance, apiToken, phoneNumber and message are required'
        });
    }

    const formattedPhone = phoneNumber.replace(/[^\d]/g, '');
    const data = {
        chatId: `${formattedPhone}@c.us`,
        message: message
    };

    const result = await makeGreenApiRequest(idInstance, apiToken, 'POST', 'sendMessage', data);
    res.json(result);
});

app.post('/api/sendFileByUrl', async (req, res) => {
    const { idInstance, apiToken, phoneNumber, fileUrl, caption } = req.body;

    if (!idInstance || !apiToken || !phoneNumber || !fileUrl) {
        return res.status(400).json({
            success: false,
            error: 'idInstance, apiToken, phoneNumber and fileUrl are required'
        });
    }

    try {
        new URL(fileUrl);
    } catch (e) {
        return res.status(400).json({
            success: false,
            error: 'Invalid file URL'
        });
    }

    const formattedPhone = phoneNumber.replace(/[^\d]/g, '');
    const data = {
        chatId: `${formattedPhone}@c.us`,
        urlFile: fileUrl,
        fileName: fileUrl.split('/').pop() || 'file'
    };

    if (caption) {
        data.caption = caption;
    }

    const result = await makeGreenApiRequest(idInstance, apiToken, 'POST', 'sendFileByUrl', data);
    res.json(result);
});

app.use((err, req, res, next) => {
    console.error('Server Error:', err);
    res.status(500).json({
        success: false,
        error: 'Internal server error'
    });
});

app.listen(PORT, () => {
    console.log('='.repeat(50));
    console.log('🚀 GREEN-API Server started successfully!');
    console.log('='.repeat(50));
    console.log(`📍 Server URL: http://localhost:${PORT}`);
    console.log(`📡 API Base: http://localhost:${PORT}/api`);
    console.log(`🌐 Frontend: http://localhost:${PORT}`);
    console.log('='.repeat(50));
    console.log('Available endpoints:');
    console.log('  GET  /api/health');
    console.log('  POST /api/getSettings');
    console.log('  POST /api/getStateInstance');
    console.log('  POST /api/sendMessage');
    console.log('  POST /api/sendFileByUrl');
    console.log('='.repeat(50));
});
