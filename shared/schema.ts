import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, decimal, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const campaigns = pgTable("campaigns", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  client: text("client").notNull(),
  status: text("status").notNull().default("draft"), // draft, active, paused, completed, archived
  budget: decimal("budget", { precision: 12, scale: 2 }).notNull(),
  spend: decimal("spend", { precision: 12, scale: 2 }).notNull().default("0"),
  startDate: text("start_date").notNull(),
  endDate: text("end_date").notNull(),
  objectives: text("objectives").notNull(),
  channels: text("channels").array().notNull(), // social, email, search, display, video, content
  impressions: integer("impressions").notNull().default(0),
  clicks: integer("clicks").notNull().default(0),
  conversions: integer("conversions").notNull().default(0),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertCampaignSchema = createInsertSchema(campaigns).omit({
  id: true,
  createdAt: true,
}).extend({
  budget: z.string().min(1, "Budget is required"),
  spend: z.string().optional(),
  startDate: z.string().min(1, "Start date is required"),
  endDate: z.string().min(1, "End date is required"),
  objectives: z.string().min(1, "Objectives are required"),
  channels: z.array(z.string()).min(1, "At least one channel is required"),
  impressions: z.number().optional(),
  clicks: z.number().optional(),
  conversions: z.number().optional(),
});

export type InsertCampaign = z.infer<typeof insertCampaignSchema>;
export type Campaign = typeof campaigns.$inferSelect;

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
