import type { Express } from "express";
import { createServer, type Server } from "http";

const ONEMAP_API = "https://www.onemap.gov.sg/api/common/elastic/search";

async function searchAddress(query: string) {
  console.log("Searching address with query:", query);
  console.log("API Token available:", !!process.env.ONEMAP_API_TOKEN);

  try {
    const response = await fetch(
      `${ONEMAP_API}?searchVal=${encodeURIComponent(
        query
      )}&returnGeom=Y&getAddrDetails=Y`,
      {
        headers: {
          'Authorization': `Bearer ${process.env.ONEMAP_API_TOKEN}`,
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        }
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error("OneMap API error response:", errorText);
      throw new Error(`OneMap API error: ${response.status} - ${errorText}`);
    }

    const data = await response.json();
    console.log("OneMap API success response:", data);
    return data.results || [];
  } catch (error) {
    console.error("OneMap API request failed:", error);
    throw error;
  }
}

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
      console.error("Search error:", error);
      res.status(500).json({ error: "Failed to search addresses" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}