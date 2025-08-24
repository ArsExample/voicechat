import React, { useState, useEffect } from 'react';
import io from 'socket.io-client';


const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOjEwLCJpYXQiOjE3NTUzODQ4NzQsImV4cCI6MTc1Nzk3Njg3NH0.KL_hQ_P6btFN7a7EbLJJtya3er_p1fmaLuelBKiwN_w";

const socket = io('http://localhost:4444', {
  auth: {
    token: TOKEN,
  }
}); // wss

function App() {
  const [messages, setMessages] = useState("");

  useEffect(() => {
    const handleMessage = (data) => {
    console.log("msg:", data);
    //setMessages(data);
  };

  socket.on('message', handleMessage);

  // Очистка при размонтировании компонента
  return () => {
    socket.off('message', handleMessage);
  };
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const type = event.target.elements.sock.value;
    const message = event.target.elements.message.value;
    if (!event.target.elements.ack.checked){
      socket.emit(type, message);
    } else {
      const result = await socket.emitWithAck(type, message);
      console.log(result)
    }
    
    event.target.elements.message.value = '';
  };

  console.log(messages)

  return (
    <div>
      <ul>
        <h1>{messages}</h1>
      </ul>
      <form onSubmit={handleSubmit}>
        type
        <input type="text" name="sock" />
        message
        <input type="text" name="message" />
        <button>Отправить</button>
        ack
        <input type="checkbox" name="ack" />
      </form>
    </div>
  );
}

export default App;