import express from "express";
import cors from "cors"
import { Server } from "socket.io"
import { createServer } from 'node:http';

const app = express();
app.use(cors());

let messages = []

const server = createServer(app);

const io = new Server(server, {
  cors: {
    origin: "https://localhost:5173", // URL вашего React-приложения
    methods: ["GET", "POST"]
  }});

app.get('/', (req, res) => {
  res.send('<h1>Hello world</h1>');
});


io.on('connection', (socket) => {// коннектим -- общаемся -- дисконнектим
  console.log('a user connected');

  socket.on("message", (message) => {
    console.log("recived message:", message);
    messages.push(message);
    io.emit("message", messages);
  })

  socket.on('disconnect', () => {
    console.log('user disconnected');
  });
});


server.listen(4444, () => {
  console.log('server running at http://localhost:4444');
});