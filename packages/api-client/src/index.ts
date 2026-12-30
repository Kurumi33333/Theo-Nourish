import createClient from "openapi-fetch";
import type { paths } from "./schema";
export function createNourishClient(baseUrl: string) {
  return createClient<paths>({ baseUrl });
}
