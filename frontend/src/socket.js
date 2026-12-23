import { io } from "socket.io-client";

const local = process.env.NODE_ENV === "development";

export function createSocket(token) {
  return io(local ? "http://localhost:5000" : window.location.origin, {
    path: local ? "/socket.io" : "/api/server",
    addTrailingSlash: local,
    auth: { token },
    autoConnect: false,
    transports: ["websocket"],
    reconnection: true,
    reconnectionAttempts: 5,
  });
}
