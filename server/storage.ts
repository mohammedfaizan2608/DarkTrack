import { type User, type InsertUser, type Scan, type InsertScan } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  createScan(scan: InsertScan): Promise<Scan>;
  getUserScans(userId: string): Promise<Scan[]>;
  getLatestScan(userId: string, email: string): Promise<Scan | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private scans: Map<string, Scan>;

  constructor() {
    this.users = new Map();
    this.scans = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.email === email,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const user: User = { 
      ...insertUser, 
      createdAt: new Date(),
      avatar: insertUser.avatar || null,
    };
    this.users.set(user.id, user);
    return user;
  }

  async createScan(insertScan: InsertScan): Promise<Scan> {
    const id = randomUUID();
    const scan: Scan = { 
      ...insertScan, 
      id,
      createdAt: new Date(),
      aiRecommendations: insertScan.aiRecommendations || null,
    };
    this.scans.set(id, scan);
    return scan;
  }

  async getUserScans(userId: string): Promise<Scan[]> {
    return Array.from(this.scans.values())
      .filter(scan => scan.userId === userId)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async getLatestScan(userId: string, email: string): Promise<Scan | undefined> {
    const scans = await this.getUserScans(userId);
    return scans.find(scan => scan.email === email);
  }
}

export const storage = new MemStorage();
