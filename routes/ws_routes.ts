export function wsRouter(req: Request, server: any) {
  const url = new URL(req.url);

  if (url.pathname === "/ws") {
    const upgraded = server.upgrade(req);
    if (upgraded) return true;
  }

  return false;
}