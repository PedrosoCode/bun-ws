import { db } from './db'

const server = Bun.serve({
  port: 3000,
  routes: {
    "/": async () => {
      const result = await db`SELECT 1 + 1 as sum`;
      return new Response(`Resultado: ${result[0].sum}`);
    },
  }
});

console.log(`Listening on ${server.url}`);