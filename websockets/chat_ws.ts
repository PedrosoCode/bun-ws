import { handleMessage } from "../controllers/chat_controller";

export const chatWebSocket = {
  open(ws: any) {
    console.log("Cliente conectado");
    ws.send("Bem-vindo!");
  },

  message(ws: any, message: string) {
    const response = handleMessage(message);
    ws.send(response);
  },

  close(ws: any) {
    console.log("Cliente desconectado");
  },
};