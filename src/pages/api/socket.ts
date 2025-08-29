import { Server } from "socket.io";
import { NextApiRequest } from "next";
import { NextApiResponseServerIO } from "../../types/next"; // custom type for TypeScript

export default function handler(req: NextApiRequest, res: NextApiResponseServerIO) {
  if (!res.socket.server.io) {
    console.log("Initializing Socket.io server...");
    const io = new Server(res.socket.server);

    io.on("connection", (socket) => {
      console.log("New client connected", socket.id);

      socket.on("ticket:new", (ticket) => {
        io.emit("ticket:new", ticket); // broadcast new ticket to all agents
      });

      socket.on("chat:new_message", (message) => {
        io.to(message.ticketId).emit("chat:new_message", message); // send to room
      });

      socket.on("join_ticket", (ticketId) => {
        socket.join(ticketId); // customer & agent join room
      });

      socket.on("disconnect", () => {
        console.log("Client disconnected", socket.id);
      });
    });

    res.socket.server.io = io;
  }
  res.end();
}
