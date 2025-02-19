import type { Express } from "express";
import { createServer, type Server } from "http";
import { searchAddress } from "@/lib/oneMap";

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/address/search", async (req, res) => {
    try {
      const query = req.query.q as string;
      if (!query || query.length < 2) {
        return res.json([]);
      }

      const results = await searchAddress(query);
      res.json(results);
    } catch (error) {
      res.status(500).json({ error: "Failed to search addresses" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
