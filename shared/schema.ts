import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, numeric, date, boolean, serial } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  name: text("name"),
  birth_date: date("birth_date"),
  terms_accepted: boolean("terms_accepted").notNull().default(false),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertUserRegisterSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
  name: true,
  birth_date: true,
  terms_accepted: true,
}).extend({
  name: z.string().min(2, "Nome obrigatório"),
  username: z.string().email("Email inválido"),
  password: z.string().min(6, "Senha deve ter ao menos 6 caracteres"),
  birth_date: z.string().min(1, "Data de nascimento obrigatória"),
  terms_accepted: z.literal(true, { errorMap: () => ({ message: "Você deve aceitar os termos" }) }),
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type InsertUserRegister = z.infer<typeof insertUserRegisterSchema>;
export type User = typeof users.$inferSelect;

export const promotions = pgTable("promotions", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  name: text("name").notNull(),
  price: numeric("price", { precision: 10, scale: 2 }).notNull(),
  location: text("location").notNull(),
  country: text("country").notNull(),
  date: date("date").notNull(),
  people: integer("people").notNull().default(1),
  image: text("image").notNull(),
});

export const insertPromotionSchema = createInsertSchema(promotions).omit({
  id: true,
});

export type InsertPromotion = z.infer<typeof insertPromotionSchema>;
export type Promotion = typeof promotions.$inferSelect;

export const flights = pgTable("flights", {
  id: serial("id").primaryKey(),
  airline: text("airline").notNull(),
  airline_logo: text("airline_logo"),
  origin: text("origin").notNull(),
  origin_code: text("origin_code").notNull(),
  destination: text("destination").notNull(),
  destination_code: text("destination_code").notNull(),
  departure_time: text("departure_time").notNull(),
  arrival_time: text("arrival_time").notNull(),
  duration_minutes: integer("duration_minutes").notNull(),
  stops: integer("stops").notNull().default(0),
  price: numeric("price", { precision: 10, scale: 2 }).notNull(),
  baggage_fee: numeric("baggage_fee", { precision: 10, scale: 2 }).notNull().default("0"),
  boarding_tax: numeric("boarding_tax", { precision: 10, scale: 2 }).notNull().default("0"),
  flight_date: date("flight_date").notNull(),
});

export const insertFlightSchema = createInsertSchema(flights).omit({ id: true });
export type InsertFlight = z.infer<typeof insertFlightSchema>;
export type Flight = typeof flights.$inferSelect;
