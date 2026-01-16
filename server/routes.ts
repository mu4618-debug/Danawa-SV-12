import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import type { NationType } from "@shared/schema";
import { z } from "zod";

const radarQuerySchema = z.object({
  month: z.string().regex(/^\d{4}-\d{2}-00$/, "Month must be in YYYY-MM-00 format"),
  nation: z.enum(["domestic", "import"]),
});

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.get("/api/months", async (_req, res) => {
    try {
      const months = await storage.getAvailableMonths();
      res.json(months);
    } catch (error) {
      console.error("Error fetching months:", error);
      res.status(500).json({ error: "Failed to fetch available months" });
    }
  });

  app.get("/api/radar", async (req, res) => {
    try {
      const parseResult = radarQuerySchema.safeParse(req.query);
      
      if (!parseResult.success) {
        return res.status(400).json({ 
          error: "Invalid query parameters", 
          details: parseResult.error.issues 
        });
      }

      const { month, nation } = parseResult.data;
      const data = await storage.getRadarData(month, nation as NationType);
      res.json(data);
    } catch (error) {
      console.error("Error fetching radar data:", error);
      res.status(500).json({ error: "Failed to fetch radar data" });
    }
  });

  return httpServer;
}
