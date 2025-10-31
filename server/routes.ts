import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertUserSchema, 
  insertSavedLocationSchema, 
  insertRideSchema,
  insertPaymentMethodSchema 
} from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // User routes
  app.post("/api/auth/register", async (req, res) => {
    try {
      const validatedData = insertUserSchema.parse(req.body);
      const user = await storage.createUser(validatedData);
      res.status(201).json({ ...user, password: undefined });
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Validation error", errors: error.errors });
      }
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/auth/user/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const user = await storage.getUser(id);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      res.json({ ...user, password: undefined });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Saved locations routes
  app.get("/api/locations/:userId", async (req, res) => {
    try {
      const { userId } = req.params;
      const locations = await storage.getSavedLocations(userId);
      res.json(locations);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/locations", async (req, res) => {
    try {
      const validatedData = insertSavedLocationSchema.parse(req.body);
      const location = await storage.createSavedLocation(validatedData);
      res.status(201).json(location);
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Validation error", errors: error.errors });
      }
      res.status(500).json({ message: error.message });
    }
  });

  app.delete("/api/locations/:id/:userId", async (req, res) => {
    try {
      const { id, userId } = req.params;
      const deleted = await storage.deleteSavedLocation(id, userId);
      if (!deleted) {
        return res.status(404).json({ message: "Location not found" });
      }
      res.status(204).send();
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Rides routes
  app.get("/api/rides/:userId", async (req, res) => {
    try {
      const { userId } = req.params;
      const rides = await storage.getUserRides(userId);
      res.json(rides);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/rides", async (req, res) => {
    try {
      const validatedData = insertRideSchema.parse(req.body);
      const ride = await storage.createRide(validatedData);
      res.status(201).json(ride);
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Validation error", errors: error.errors });
      }
      res.status(500).json({ message: error.message });
    }
  });

  app.patch("/api/rides/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const partialSchema = insertRideSchema.partial();
      const validatedData = partialSchema.parse(req.body);
      const updated = await storage.updateRide(id, validatedData);
      if (!updated) {
        return res.status(404).json({ message: "Ride not found" });
      }
      res.json(updated);
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Validation error", errors: error.errors });
      }
      res.status(500).json({ message: error.message });
    }
  });

  // Payment methods routes
  app.get("/api/payment-methods/:userId", async (req, res) => {
    try {
      const { userId } = req.params;
      const methods = await storage.getPaymentMethods(userId);
      res.json(methods);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/payment-methods", async (req, res) => {
    try {
      const validatedData = insertPaymentMethodSchema.parse(req.body);
      const method = await storage.createPaymentMethod(validatedData);
      res.status(201).json(method);
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Validation error", errors: error.errors });
      }
      res.status(500).json({ message: error.message });
    }
  });

  app.delete("/api/payment-methods/:id/:userId", async (req, res) => {
    try {
      const { id, userId } = req.params;
      const deleted = await storage.deletePaymentMethod(id, userId);
      if (!deleted) {
        return res.status(404).json({ message: "Payment method not found" });
      }
      res.status(204).send();
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.put("/api/payment-methods/:id/:userId/default", async (req, res) => {
    try {
      const { id, userId } = req.params;
      await storage.setDefaultPaymentMethod(id, userId);
      res.status(204).send();
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Price estimation route (simulated)
  app.post("/api/estimate-price", async (req, res) => {
    try {
      const { pickup, dropoff, service, vehicleType } = req.body;
      
      // Simulated pricing logic
      const baseDistance = 8.5; // km
      const basePrices: Record<string, Record<string, number>> = {
        uber: { hatchback: 12, sedan: 18, suv: 25 },
        ola: { hatchback: 10, sedan: 16, bike: 5, auto: 8 },
        rapido: { bike: 4, auto: 7 },
      };

      const basePrice = basePrices[service]?.[vehicleType] || 10;
      const totalPrice = Math.round(basePrice * baseDistance);
      const eta = Math.floor(Math.random() * 5) + 3; // 3-7 minutes

      res.json({
        price: totalPrice,
        baseFare: Math.round(totalPrice * 0.85),
        surgeFare: Math.round(totalPrice * 0.15),
        distance: baseDistance,
        duration: 25,
        eta,
      });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
