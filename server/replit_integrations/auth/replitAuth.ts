import type { RequestHandler } from "express";

export const isAuthenticated: RequestHandler = async (req, res, next) => {
  // Temporary bypass for local development
  req.user = {
    claims: {
      sub: "local-dev-user"
    }
  };

  next();
};