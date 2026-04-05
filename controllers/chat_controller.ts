export function handleMessage(message: string) {
  console.log("Recebido:", message);
  return `Você disse: ${message}`;
}