const API_BASE_URL = window.location.origin + '/api';

function getCredentials() {
    const idInstance = document.getElementById('idInstance').value.trim();
    const apiToken = document.getElementById('apiToken').value.trim();
    
    if (!idInstance || !apiToken) {
        alert('Пожалуйста, введите idInstance и ApiTokenInstance');
        return null;
    }
    
    return { idInstance, apiToken };
}

function displayResponse(data, isError = false) {
    const responseArea = document.getElementById('response');
    const timestamp = new Date().toLocaleString('ru-RU');
    
    const formattedResponse = {
        timestamp: timestamp,
        status: isError ? 'ERROR' : 'SUCCESS',
        data: data
    };
    
    responseArea.value = JSON.stringify(formattedResponse, null, 2);
    
    responseArea.classList.remove('success', 'error');
    responseArea.classList.add(isError ? 'error' : 'success');
    
    setTimeout(() => {
        responseArea.classList.remove('success', 'error');
    }, 3000);
}

function setButtonsDisabled(disabled) {
    document.querySelectorAll('.btn').forEach(btn => {
        btn.disabled = disabled;
        if (disabled) {
            btn.classList.add('loading');
        } else {
            btn.classList.remove('loading');
        }
    });
}

async function makeApiRequest(endpoint, body = {}) {
    const credentials = getCredentials();
    if (!credentials) return;
    
    try {
        setButtonsDisabled(true);
        displayResponse({ message: 'Загрузка...' });
        
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                idInstance: credentials.idInstance,
                apiToken: credentials.apiToken,
                ...body
            })
        });
        
        const data = await response.json();
        
        if (!data.success) {
            throw new Error(data.error?.message || JSON.stringify(data.error) || 'Unknown error');
        }
        
        displayResponse(data.data);
        return data.data;
        
    } catch (error) {
        console.error('API Error:', error);
        displayResponse({
            error: error.message,
            endpoint: endpoint
        }, true);
    } finally {
        setButtonsDisabled(false);
    }
}

async function getSettings() {
    await makeApiRequest('/getSettings');
}

async function getStateInstance() {
    await makeApiRequest('/getStateInstance');
}

async function sendMessage() {
    const phoneNumber = document.getElementById('phoneNumber').value.trim();
    const message = document.getElementById('messageText').value.trim();
    
    if (!phoneNumber || !message) {
        alert('Пожалуйста, введите номер телефона и текст сообщения');
        return;
    }
    
    await makeApiRequest('/sendMessage', {
        phoneNumber: phoneNumber,
        message: message
    });
}

async function sendFileByUrl() {
    const phoneNumber = document.getElementById('phoneNumberFile').value.trim();
    const fileUrl = document.getElementById('fileUrl').value.trim();
    
    if (!phoneNumber || !fileUrl) {
        alert('Пожалуйста, введите номер телефона и URL файла');
        return;
    }
    
    try {
        new URL(fileUrl);
    } catch (e) {
        alert('Пожалуйста, введите корректный URL файла');
        return;
    }
    
    await makeApiRequest('/sendFileByUrl', {
        phoneNumber: phoneNumber,
        fileUrl: fileUrl
    });
}

document.addEventListener('DOMContentLoaded', () => {
    console.log('GREEN-API Application loaded');
    console.log('API Base URL:', API_BASE_URL);
    
    fetch(`${API_BASE_URL}/health`)
        .then(res => res.json())
        .then(data => {
            console.log('Server status:', data);
            displayResponse({
                message: 'Добро пожаловать в GREEN-API тестовое приложение!',
                instructions: [
                    '1. Введите idInstance и ApiTokenInstance',
                    '2. Нажмите getSettings для проверки подключения',
                    '3. Используйте остальные методы для работы с WhatsApp'
                ],
                serverStatus: data
            });
        })
        .catch(err => {
            console.error('Server connection error:', err);
            displayResponse({
                error: 'Не удалось подключиться к серверу',
                details: err.message
            }, true);
        });
    
    const savedIdInstance = localStorage.getItem('idInstance');
    const savedApiToken = localStorage.getItem('apiToken');
    
    if (savedIdInstance) {
        document.getElementById('idInstance').value = savedIdInstance;
    }
    
    if (savedApiToken) {
        document.getElementById('apiToken').value = savedApiToken;
    }
    
    document.getElementById('idInstance').addEventListener('change', (e) => {
        localStorage.setItem('idInstance', e.target.value);
    });
    
    document.getElementById('apiToken').addEventListener('change', (e) => {
        localStorage.setItem('apiToken', e.target.value);
    });
    
    document.querySelectorAll('input, textarea').forEach(input => {
        if (input.id !== 'messageText') {
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    const section = input.closest('.section');
                    const button = section?.querySelector('.btn');
                    if (button && !button.disabled) {
                        button.click();
                    }
                }
            });
        }
    });
});
