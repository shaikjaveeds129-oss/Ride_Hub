import { sql } from "drizzle-orm";
import { pgTable, text, varchar, decimal, timestamp, integer, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Users table for authentication and profile
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  name: text("name").notNull(),
  phone: text("phone"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Saved locations (home, work, favorites)
export const savedLocations = pgTable("saved_locations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  label: text("label").notNull(), // "home", "work", or custom
  address: text("address").notNull(),
  latitude: decimal("latitude", { precision: 10, scale: 7 }).notNull(),
  longitude: decimal("longitude", { precision: 10, scale: 7 }).notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertSavedLocationSchema = createInsertSchema(savedLocations).omit({
  id: true,
  createdAt: true,
});

export type InsertSavedLocation = z.infer<typeof insertSavedLocationSchema>;
export type SavedLocation = typeof savedLocations.$inferSelect;

// Rides/bookings table
export const rides = pgTable("rides", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  service: text("service").notNull(), // "uber", "ola", "rapido"
  vehicleType: text("vehicle_type").notNull(), // "sedan", "hatchback", "bike", "auto"
  
  pickupAddress: text("pickup_address").notNull(),
  pickupLat: decimal("pickup_lat", { precision: 10, scale: 7 }).notNull(),
  pickupLng: decimal("pickup_lng", { precision: 10, scale: 7 }).notNull(),
  
  dropoffAddress: text("dropoff_address").notNull(),
  dropoffLat: decimal("dropoff_lat", { precision: 10, scale: 7 }).notNull(),
  dropoffLng: decimal("dropoff_lng", { precision: 10, scale: 7 }).notNull(),
  
  distance: decimal("distance", { precision: 8, scale: 2 }).notNull(), // in kilometers
  duration: integer("duration").notNull(), // in minutes
  baseFare: decimal("base_fare", { precision: 8, scale: 2 }).notNull(),
  surgeFare: decimal("surge_fare", { precision: 8, scale: 2 }).notNull().default("0"),
  totalFare: decimal("total_fare", { precision: 8, scale: 2 }).notNull(),
  
  status: text("status").notNull().default("confirmed"), // confirmed, ongoing, completed, cancelled
  driverName: text("driver_name"),
  driverRating: decimal("driver_rating", { precision: 2, scale: 1 }),
  vehicleNumber: text("vehicle_number"),
  
  bookedAt: timestamp("booked_at").notNull().defaultNow(),
  completedAt: timestamp("completed_at"),
});

export const insertRideSchema = createInsertSchema(rides).omit({
  id: true,
  bookedAt: true,
});

export type InsertRide = z.infer<typeof insertRideSchema>;
export type Ride = typeof rides.$inferSelect;

// Payment methods
export const paymentMethods = pgTable("payment_methods", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  type: text("type").notNull(), // "card", "upi", "wallet", "cash"
  label: text("label").notNull(), // "Visa ending in 1234", "GPay", etc
  isDefault: boolean("is_default").notNull().default(false),
  last4: text("last_4"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertPaymentMethodSchema = createInsertSchema(paymentMethods).omit({
  id: true,
  createdAt: true,
});

export type InsertPaymentMethod = z.infer<typeof insertPaymentMethodSchema>;
export type PaymentMethod = typeof paymentMethods.$inferSelect;
