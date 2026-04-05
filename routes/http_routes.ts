import { homeController } from "../controllers/home_controller";

export async function httpRouter(req: Request) {
  const url = new URL(req.url);

  if (url.pathname === "/") {
    return homeController();
  }

  return new Response("Not found", { status: 404 });
}