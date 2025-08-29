import { useEffect, useState } from "react";
import io from "socket.io-client";

let socket;

export default function TicketChat({ ticketId }) {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");

  useEffect(() => {
    fetch("/api/socket"); // initialize server if not already

    socket = io();

    socket.emit("join_ticket", ticketId);

    socket.on("chat:new_message", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    return () => {
      socket.disconnect();
    };
  }, [ticketId]);

  const sendMessage = () => {
    const msg = { ticketId, content: newMessage, senderId: "currentUserId" };
    socket.emit("chat:new_message", msg);
    setNewMessage("");
  };

  return (
    <div>
      <div className="messages">
        {messages.map((m, idx) => (
          <div key={idx}>{m.content}</div>
        ))}
      </div>
      <input
        type="text"
        value={newMessage}
        onChange={(e) => setNewMessage(e.target.value)}
      />
      <button onClick={sendMessage}>Send</button>
    </div>
  );
}
