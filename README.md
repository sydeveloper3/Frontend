# Chit Chat

Client of Chit Chat, a real-time one-to-one chat app. The server is in the [Backend repo](https://github.com/sydeveloper3/Backend).

**Stack:** React, React Router, Socket.IO client, Axios

## Features

- Register, login and avatar selection
- One-to-one chat that updates live, with an emoji picker
- JWT sent with every request, and automatic return to login when it expires

## Run it locally

Start the [server](https://github.com/sydeveloper3/Backend) first, then:

```bash
npm install
cp .env.example .env
npm start
```

## Where to look

- `src/utils/api.js`: adds the token to each request and handles expired logins
- `src/pages/Chat.js`: opens the socket connection
- `src/components/ChatContainer.js`: loads, sends and receives messages
