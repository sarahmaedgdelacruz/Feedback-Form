const express = require('express');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http);

app.use(express.static('public')); // to serve static HTML + JS

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/index.html');
});

io.on('connection', (socket) => {
  console.log('A user connected');

  socket.on('posting_form', (data) => {
    console.log('Form data received:', data);

    const formattedMessage = `You emitted the following values to the server: { name: '${data.name}', course_title: '${data.course}', score: ${data.score}, reason: '${data.reason}' }`;

    const randomId = Math.floor(Math.random() * 1000) + 1;

    socket.emit('updated_message', formattedMessage);
    socket.emit('id_number', randomId);
  });
});

const PORT = 3000;
http.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
