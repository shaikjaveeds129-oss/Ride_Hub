import { type User, type InsertUser, type Campaign, type InsertCampaign } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getCampaign(id: string): Promise<Campaign | undefined>;
  getAllCampaigns(): Promise<Campaign[]>;
  createCampaign(campaign: InsertCampaign): Promise<Campaign>;
  updateCampaign(id: string, campaign: Partial<InsertCampaign>): Promise<Campaign | undefined>;
  deleteCampaign(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private campaigns: Map<string, Campaign>;

  constructor() {
    this.users = new Map();
    this.campaigns = new Map();
    this.seedCampaigns();
  }

  private seedCampaigns() {
    const sampleCampaigns: InsertCampaign[] = [
      {
        name: "Q4 Product Launch",
        client: "TechCorp Industries",
        status: "active",
        budget: "75000",
        spend: "42500",
        startDate: "2025-10-01",
        endDate: "2025-12-31",
        objectives: "Launch new product line with awareness campaign targeting tech professionals. Achieve 50k impressions and 2k conversions in Q4.",
        channels: ["social", "search", "email"],
        impressions: 125000,
        clicks: 8500,
        conversions: 425,
      },
      {
        name: "Holiday Sale Campaign",
        client: "Retail Solutions Ltd",
        status: "active",
        budget: "50000",
        spend: "28000",
        startDate: "2025-11-15",
        endDate: "2025-12-25",
        objectives: "Drive holiday sales with targeted promotions and seasonal messaging. Focus on conversion optimization.",
        channels: ["display", "social", "email"],
        impressions: 98000,
        clicks: 6200,
        conversions: 310,
      },
      {
        name: "Brand Awareness Initiative",
        client: "Global Brands Co",
        status: "completed",
        budget: "100000",
        spend: "95000",
        startDate: "2025-07-01",
        endDate: "2025-09-30",
        objectives: "Increase brand recognition in key markets through multi-channel storytelling and engagement campaigns.",
        channels: ["video", "social", "content", "display"],
        impressions: 450000,
        clicks: 22500,
        conversions: 1125,
      },
      {
        name: "Lead Generation Campaign",
        client: "B2B Services Inc",
        status: "active",
        budget: "60000",
        spend: "35000",
        startDate: "2025-09-01",
        endDate: "2025-11-30",
        objectives: "Generate qualified leads for B2B services through targeted content marketing and LinkedIn advertising.",
        channels: ["search", "content", "email"],
        impressions: 75000,
        clicks: 5250,
        conversions: 525,
      },
      {
        name: "Summer Promotion",
        client: "Fashion Retail Group",
        status: "paused",
        budget: "40000",
        spend: "18000",
        startDate: "2025-06-01",
        endDate: "2025-08-31",
        objectives: "Promote summer collection with special discounts and influencer partnerships.",
        channels: ["social", "display"],
        impressions: 65000,
        clicks: 3250,
        conversions: 162,
      },
      {
        name: "App Launch Campaign",
        client: "Mobile First StartUp",
        status: "draft",
        budget: "80000",
        spend: "0",
        startDate: "2026-01-15",
        endDate: "2026-03-15",
        objectives: "Launch mobile app with beta testing program and early adopter incentives. Build initial user base.",
        channels: ["social", "search", "video"],
        impressions: 0,
        clicks: 0,
        conversions: 0,
      },
    ];

    sampleCampaigns.forEach((campaign) => {
      const id = randomUUID();
      const fullCampaign: Campaign = {
        ...campaign,
        id,
        createdAt: new Date(),
      };
      this.campaigns.set(id, fullCampaign);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getCampaign(id: string): Promise<Campaign | undefined> {
    return this.campaigns.get(id);
  }

  async getAllCampaigns(): Promise<Campaign[]> {
    return Array.from(this.campaigns.values());
  }

  async createCampaign(insertCampaign: InsertCampaign): Promise<Campaign> {
    const id = randomUUID();
    const campaign: Campaign = {
      ...insertCampaign,
      id,
      createdAt: new Date(),
    };
    this.campaigns.set(id, campaign);
    return campaign;
  }

  async updateCampaign(
    id: string,
    updates: Partial<InsertCampaign>
  ): Promise<Campaign | undefined> {
    const existing = this.campaigns.get(id);
    if (!existing) {
      return undefined;
    }

    const updated: Campaign = {
      ...existing,
      ...updates,
    };
    this.campaigns.set(id, updated);
    return updated;
  }

  async deleteCampaign(id: string): Promise<boolean> {
    return this.campaigns.delete(id);
  }
}

export const storage = new MemStorage();
