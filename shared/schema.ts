import { sql } from "drizzle-orm";
import { pgTable, text, varchar, json } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const deities = pgTable("deities", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  culture: text("culture").notNull(),
  domains: json("domains").$type<string[]>().notNull().default([]),
  elements: json("elements").$type<string[]>().notNull().default([]),
  symbols: json("symbols").$type<string[]>().notNull().default([]),
  epithets: json("epithets").$type<string[]>().notNull().default([]),
  offerings: json("offerings").$type<string[]>().notNull().default([]),
  cautions: json("cautions").$type<string[]>().notNull().default([]),
  stories: json("stories").$type<string[]>().notNull().default([]),
  whyMatters: text("why_matters"),
  image: text("image"),
});

export const insertDeitySchema = createInsertSchema(deities).omit({
  id: true,
});

export type InsertDeity = z.infer<typeof insertDeitySchema>;
export type Deity = typeof deities.$inferSelect;

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
