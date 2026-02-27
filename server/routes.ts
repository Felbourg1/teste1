import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import bcrypt from "bcrypt";
import { storage } from "./storage";
import { insertPromotionSchema, insertUserRegisterSchema } from "@shared/schema";
import { z } from "zod";

const flightFilterSchema = z.object({
  origin: z.string().optional(),
  destination: z.string().optional(),
  stops: z.coerce.number().int().min(0).optional(),
  airline: z.string().optional(),
  maxPrice: z.coerce.number().optional(),
});

const loginSchema = z.object({
  username: z.string().min(1),
  password: z.string().min(1),
});

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.get("/api/flights", async (req, res) => {
    try {
      const filters = flightFilterSchema.parse(req.query);
      const result = await storage.getFlights(filters);
      res.json(result);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: "Parâmetros inválidos", errors: err.errors });
      }
      res.status(500).json({ message: "Erro ao buscar voos" });
    }
  });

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

  app.post("/api/auth/register", async (req: Request, res: Response) => {
    try {
      const data = insertUserRegisterSchema.parse(req.body);
      const existing = await storage.getUserByUsername(data.username);
      if (existing) {
        return res.status(409).json({ message: "Email já cadastrado" });
      }
      const hashedPassword = await bcrypt.hash(data.password, 10);
      await storage.createUser({
        username: data.username,
        password: hashedPassword,
        name: data.name ?? null,
        birth_date: data.birth_date ?? null,
        terms_accepted: data.terms_accepted,
      });
      res.status(201).json({ ok: true });
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: "Dados inválidos", errors: err.errors });
      }
      res.status(500).json({ message: "Erro ao registrar usuário" });
    }
  });

  app.post("/api/auth/login", async (req: Request, res: Response) => {
    try {
      const { username, password } = loginSchema.parse(req.body);
      const user = await storage.getUserByUsername(username);
      if (!user) {
        return res.status(401).json({ message: "Email ou senha inválidos" });
      }
      const valid = await bcrypt.compare(password, user.password);
      if (!valid) {
        return res.status(401).json({ message: "Email ou senha inválidos" });
      }
      req.session.userId = user.id;
      const { password: _, ...safeUser } = user;
      res.json(safeUser);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: "Dados inválidos" });
      }
      res.status(500).json({ message: "Erro ao fazer login" });
    }
  });

  app.post("/api/auth/logout", (req: Request, res: Response) => {
    req.session.destroy(() => {
      res.json({ ok: true });
    });
  });

  app.get("/api/auth/me", async (req: Request, res: Response) => {
    const userId = req.session.userId;
    if (!userId) {
      return res.status(401).json({ message: "Não autenticado" });
    }
    try {
      const user = await storage.getUser(userId);
      if (!user) {
        return res.status(401).json({ message: "Usuário não encontrado" });
      }
      const { password: _, ...safeUser } = user;
      res.json(safeUser);
    } catch (err) {
      res.status(500).json({ message: "Erro ao buscar usuário" });
    }
  });

  return httpServer;
}
