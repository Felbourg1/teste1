import { type User, type InsertUser, type Promotion, type InsertPromotion, users, promotions } from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: Partial<User> & Pick<User, "username" | "password">): Promise<User>;
  getPromotions(): Promise<Promotion[]>;
  getPromotion(id: number): Promise<Promotion | undefined>;
  createPromotion(promo: InsertPromotion): Promise<Promotion>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.id, id));
    return result[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.username, username));
    return result[0];
  }

  async createUser(insertUser: Partial<User> & Pick<User, "username" | "password">): Promise<User> {
    const result = await db.insert(users).values(insertUser as any).returning();
    return result[0];
  }

  async getPromotions(): Promise<Promotion[]> {
    return await db.select().from(promotions);
  }

  async getPromotion(id: number): Promise<Promotion | undefined> {
    const result = await db.select().from(promotions).where(eq(promotions.id, id));
    return result[0];
  }

  async createPromotion(promo: InsertPromotion): Promise<Promotion> {
    const result = await db.insert(promotions).values(promo).returning();
    return result[0];
  }
}

export const storage = new DatabaseStorage();
