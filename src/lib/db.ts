import service from "../../service.mjs";

// On Compute the client comes from the service's database dependency; the
// URL it connects through arrives from service.load(), never from .env.
// service.load() caches its result, so a call per request is safe.
export function getDb() {
  return service.load().db.client;
}
