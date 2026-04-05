import { db } from "../db";

export async function homeController() {
  const result = await db`SELECT 1 + 1 as sum`;
  return new Response(`Resultado: ${result[0].sum}`);
}