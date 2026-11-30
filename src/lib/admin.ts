// Demo passcode for the Cloudifoni admin console (client-facing sample app).
export const ADMIN_KEY = "cloudifoni2026";

export function isAdmin(req: Request): boolean {
  const key = req.headers.get("x-admin-key");
  return key === ADMIN_KEY;
}
