import { createNourishClient } from "@nourish/api-client";
// Connect only to the developer-configured private origin, never an implicit public server.
export function configuredClient() {
  const url = process.env.EXPO_PUBLIC_API_BASE_URL;
  return url ? createNourishClient(url) : null;
}
