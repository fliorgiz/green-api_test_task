# GREEN-API тестовое задание

Тестовое на позицию Backend разработчика в GREEN-API. Сделал fullstack приложение для работы с WhatsApp через их API.

## Что это

Простое веб-приложение, которое позволяет отправлять сообщения в WhatsApp через GREEN-API. Backend на Node.js, frontend на чистом JS без фреймворков.

## Стек

- Node.js + Express
- Axios для запросов
- Vanilla JS на фронте
- GREEN-API для интеграции с WhatsApp

## Как запустить

```bash
npm install
npm start
```

Откроется на http://localhost:3000

## Что умеет

Реализовал 4 метода из задания:

- **getSettings** - получает настройки инстанса
- **getStateInstance** - проверяет подключен ли WhatsApp
- **sendMessage** - отправляет текстовое сообщение
- **sendFileByUrl** - отправляет файл по ссылке

## Как использовать

1. Зарегистрироваться на green-api.com
2. Создать инстанс и получить idInstance + ApiTokenInstance
3. Отсканировать QR-код в WhatsApp
4. Ввести credentials на странице
5. Жать кнопки и смотреть результат

## Структура

```
├── server.js          # Backend на Express
├── package.json       # Зависимости
├── public/           
│   ├── index.html    # HTML страница
│   ├── styles.css    # Стили
│   └── script.js     # JS логика
└── vercel.json       # Конфиг для деплоя
```

## API endpoints

Все работает через POST запросы к `/api/*`:

- `POST /api/getSettings` - настройки
- `POST /api/getStateInstance` - статус
- `POST /api/sendMessage` - отправка сообщения
- `POST /api/sendFileByUrl` - отправка файла

В body нужно передавать:
```json
{
  "idInstance": "ваш_id",
  "apiToken": "ваш_токен",
  ...остальные параметры
}
```

## Деплой

Проще всего на Vercel:

```bash
npm i -g vercel
vercel
```

Или просто запушить на GitHub и подключить в интерфейсе Vercel.

Также подойдет Railway, Render или любой другой хостинг с поддержкой Node.js.

## Что хотелось показать

- Умею в Node.js и Express
- Понимаю как работать с REST API
- Могу быстро разобраться в новом API по документации
- Делаю нормальный UI, хоть задание и не требовало особой красоты
- Пишу чистый код и структурирую проекты

## Автор

Николай Никитин, fullstack разработчик

Сделано за пару часов для тестового в GREEN-API.
