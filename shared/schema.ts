import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, numeric, date, boolean } from "drizzle-orm/pg-core";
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
