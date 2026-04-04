import { db } from './db'

const server = Bun.serve({
  port: 3000,

  fetch(req, server) {
    const url = new URL(req.url);

    if (url.pathname === "/ws") {
      const upgraded = server.upgrade(req);

      if (upgraded) return; 
      return new Response("Upgrade failed", { status: 500 });
    }

    if (url.pathname === "/") {
      return (async () => {
        const result = await db`SELECT 1 + 1 as sum`;
        return new Response(`Resultado: ${result[0].sum}`);
      })();
    }

    return new Response("Not found", { status: 404 });
  },

  websocket: {
    open(ws) {
      console.log("Cliente conectado");
      ws.send("Bem-vindo!");
    },

    message(ws, message) {
      console.log("Recebido:", message);

      // echo
      ws.send(`Você disse: ${message}`);
    },

    close(ws) {
      console.log("Cliente desconectado");
    },
  },
});

console.log(`Listening on ${server.url}`);