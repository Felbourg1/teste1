import { type User, type InsertUser, type Promotion, type InsertPromotion, type Flight, users, promotions, flights } from "@shared/schema";
import { db } from "./db";
import { eq, and, ilike, or } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: Partial<User> & Pick<User, "username" | "password">): Promise<User>;
  getPromotions(): Promise<Promotion[]>;
  getPromotion(id: number): Promise<Promotion | undefined>;
  createPromotion(promo: InsertPromotion): Promise<Promotion>;
  getFlights(filters?: { origin?: string; destination?: string; stops?: number; airline?: string; maxPrice?: number }): Promise<Flight[]>;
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

  async getFlights(filters?: { origin?: string; destination?: string; stops?: number; airline?: string; maxPrice?: number }): Promise<Flight[]> {
    let query = db.select().from(flights).$dynamic();
    const conditions = [];

    if (filters?.origin) {
      conditions.push(
        or(
          ilike(flights.origin, `%${filters.origin}%`),
          ilike(flights.origin_code, `%${filters.origin}%`)
        )
      );
    }
    if (filters?.destination) {
      conditions.push(
        or(
          ilike(flights.destination, `%${filters.destination}%`),
          ilike(flights.destination_code, `%${filters.destination}%`)
        )
      );
    }
    if (filters?.stops !== undefined && filters.stops >= 0) {
      conditions.push(eq(flights.stops, filters.stops));
    }
    if (filters?.airline) {
      conditions.push(ilike(flights.airline, `%${filters.airline}%`));
    }

    if (conditions.length > 0) {
      query = query.where(and(...conditions));
    }

    return await query;
  }
}

export const storage = new DatabaseStorage();
