import { type User, type UpsertUser, type Scan, type InsertScan, users, scans } from "@shared/schema";
import { db } from "./db";
import { eq, desc, and } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  createScan(scan: InsertScan): Promise<Scan>;
  getUserScans(userId: string): Promise<Scan[]>;
  getLatestScan(userId: string, email: string): Promise<Scan | undefined>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  async createScan(insertScan: InsertScan): Promise<Scan> {
    const scanData = {
      ...insertScan,
      breaches: insertScan.breaches as any,
      aiRecommendations: insertScan.aiRecommendations as any,
    };
    const [scan] = await db.insert(scans).values(scanData).returning();
    return scan;
  }

  async getUserScans(userId: string): Promise<Scan[]> {
    return await db
      .select()
      .from(scans)
      .where(eq(scans.userId, userId))
      .orderBy(desc(scans.createdAt));
  }

  async getLatestScan(userId: string, email: string): Promise<Scan | undefined> {
    const [scan] = await db
      .select()
      .from(scans)
      .where(and(eq(scans.userId, userId), eq(scans.email, email)))
      .orderBy(desc(scans.createdAt))
      .limit(1);
    return scan;
  }
}

export const storage = new DatabaseStorage();
