// RideHub storage interface using PostgreSQL database
import { 
  users, savedLocations, rides, paymentMethods,
  type User, type InsertUser,
  type SavedLocation, type InsertSavedLocation,
  type Ride, type InsertRide,
  type PaymentMethod, type InsertPaymentMethod
} from "@shared/schema";
import { db } from "./db";
import { eq, and, desc } from "drizzle-orm";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Saved locations
  getSavedLocations(userId: string): Promise<SavedLocation[]>;
  createSavedLocation(location: InsertSavedLocation): Promise<SavedLocation>;
  deleteSavedLocation(id: string, userId: string): Promise<boolean>;
  
  // Rides
  getRide(id: string): Promise<Ride | undefined>;
  getUserRides(userId: string): Promise<Ride[]>;
  createRide(ride: InsertRide): Promise<Ride>;
  updateRide(id: string, updates: Partial<InsertRide>): Promise<Ride | undefined>;
  
  // Payment methods
  getPaymentMethods(userId: string): Promise<PaymentMethod[]>;
  createPaymentMethod(method: InsertPaymentMethod): Promise<PaymentMethod>;
  deletePaymentMethod(id: string, userId: string): Promise<boolean>;
  setDefaultPaymentMethod(id: string, userId: string): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  // Saved locations
  async getSavedLocations(userId: string): Promise<SavedLocation[]> {
    return await db.select().from(savedLocations)
      .where(eq(savedLocations.userId, userId))
      .orderBy(savedLocations.createdAt);
  }

  async createSavedLocation(location: InsertSavedLocation): Promise<SavedLocation> {
    const [created] = await db.insert(savedLocations).values(location).returning();
    return created;
  }

  async deleteSavedLocation(id: string, userId: string): Promise<boolean> {
    const result = await db.delete(savedLocations)
      .where(and(eq(savedLocations.id, id), eq(savedLocations.userId, userId)));
    return result.rowCount ? result.rowCount > 0 : false;
  }

  // Rides
  async getRide(id: string): Promise<Ride | undefined> {
    const [ride] = await db.select().from(rides).where(eq(rides.id, id));
    return ride || undefined;
  }

  async getUserRides(userId: string): Promise<Ride[]> {
    return await db.select().from(rides)
      .where(eq(rides.userId, userId))
      .orderBy(desc(rides.bookedAt));
  }

  async createRide(insertRide: InsertRide): Promise<Ride> {
    const [ride] = await db.insert(rides).values(insertRide).returning();
    return ride;
  }

  async updateRide(id: string, updates: Partial<InsertRide>): Promise<Ride | undefined> {
    const [updated] = await db.update(rides)
      .set(updates)
      .where(eq(rides.id, id))
      .returning();
    return updated || undefined;
  }

  // Payment methods
  async getPaymentMethods(userId: string): Promise<PaymentMethod[]> {
    return await db.select().from(paymentMethods)
      .where(eq(paymentMethods.userId, userId))
      .orderBy(paymentMethods.createdAt);
  }

  async createPaymentMethod(method: InsertPaymentMethod): Promise<PaymentMethod> {
    const [created] = await db.insert(paymentMethods).values(method).returning();
    return created;
  }

  async deletePaymentMethod(id: string, userId: string): Promise<boolean> {
    const result = await db.delete(paymentMethods)
      .where(and(eq(paymentMethods.id, id), eq(paymentMethods.userId, userId)));
    return result.rowCount ? result.rowCount > 0 : false;
  }

  async setDefaultPaymentMethod(id: string, userId: string): Promise<void> {
    // First, unset all defaults for this user
    await db.update(paymentMethods)
      .set({ isDefault: false })
      .where(eq(paymentMethods.userId, userId));
    
    // Then set the new default
    await db.update(paymentMethods)
      .set({ isDefault: true })
      .where(and(eq(paymentMethods.id, id), eq(paymentMethods.userId, userId)));
  }
}

export const storage = new DatabaseStorage();
