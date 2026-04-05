import { httpRouter } from "./routes/http_routes";
import { wsRouter } from "./routes/ws_routes";
import { chatWebSocket } from "./websockets/chat_ws";

const server = Bun.serve({
  port: 3000,

  fetch(req, server) {
    const isWs = wsRouter(req, server);
    if (isWs) return;

    return httpRouter(req);
  },

  websocket: chatWebSocket,
});

console.log(`Listening on ${server.url}`);