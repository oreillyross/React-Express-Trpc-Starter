import type { Request, Response } from "express";

export async function createContext({
  req,
  res,
}: {
  req: Request;
  res: Response;
}) {
  // 🔥 v0 AUTH (always present)
  const user = {
    id: "dev-user",
    email: "dev@local",
  };

  return { req, res, user };
}

export type Context = Awaited<ReturnType<typeof createContext>>;