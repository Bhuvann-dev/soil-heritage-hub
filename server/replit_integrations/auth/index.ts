import type { Express } from "express";
import { registerAuthRoutes } from "./routes";

console.log("DB URL:", process.env.DATABASE_URL);

// Dummy setupAuth for local dev
export function setupAuth(app: Express) {
  // no-op for local development
}

export { registerAuthRoutes };