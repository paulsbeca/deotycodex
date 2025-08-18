import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertDeitySchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all deities
  app.get("/api/deities", async (req, res) => {
    try {
      const deities = await storage.getAllDeities();
      res.json(deities);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch deities" });
    }
  });

  // Get single deity
  app.get("/api/deities/:id", async (req, res) => {
    try {
      const deity = await storage.getDeity(req.params.id);
      if (!deity) {
        return res.status(404).json({ message: "Deity not found" });
      }
      res.json(deity);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch deity" });
    }
  });

  // Search deities
  app.get("/api/deities/search/:query", async (req, res) => {
    try {
      const deities = await storage.searchDeities(req.params.query);
      res.json(deities);
    } catch (error) {
      res.status(500).json({ message: "Failed to search deities" });
    }
  });

  // Filter deities
  app.post("/api/deities/filter", async (req, res) => {
    try {
      const filters = req.body;
      const deities = await storage.filterDeities(filters);
      res.json(deities);
    } catch (error) {
      res.status(500).json({ message: "Failed to filter deities" });
    }
  });

  // Create deity
  app.post("/api/deities", async (req, res) => {
    try {
      const validatedData = insertDeitySchema.parse(req.body);
      const deity = await storage.createDeity(validatedData);
      res.status(201).json(deity);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid deity data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create deity" });
    }
  });

  // Import deities
  app.post("/api/deities/import", async (req, res) => {
    try {
      const deitiesData = z.array(insertDeitySchema).parse(req.body);
      const imported = await storage.importDeities(deitiesData);
      res.json({ message: `Successfully imported ${imported.length} deities`, deities: imported });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid deities data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to import deities" });
    }
  });

  // Update deity
  app.patch("/api/deities/:id", async (req, res) => {
    try {
      const updateData = insertDeitySchema.partial().parse(req.body);
      const deity = await storage.updateDeity(req.params.id, updateData);
      if (!deity) {
        return res.status(404).json({ message: "Deity not found" });
      }
      res.json(deity);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid deity data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to update deity" });
    }
  });

  // Delete deity
  app.delete("/api/deities/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteDeity(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: "Deity not found" });
      }
      res.json({ message: "Deity deleted successfully" });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete deity" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
