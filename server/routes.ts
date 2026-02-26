import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertPromotionSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.get("/api/promotions", async (_req, res) => {
    try {
      const promos = await storage.getPromotions();
      res.json(promos);
    } catch (err) {
      res.status(500).json({ message: "Erro ao buscar promoções" });
    }
  });

  app.post("/api/promotions", async (req, res) => {
    try {
      const data = insertPromotionSchema.parse(req.body);
      const promo = await storage.createPromotion(data);
      res.status(201).json(promo);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: "Dados inválidos", errors: err.errors });
      }
      res.status(500).json({ message: "Erro ao criar promoção" });
    }
  });

  return httpServer;
}
