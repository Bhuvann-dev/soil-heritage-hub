import {
  users, regions, farmers, products, routes, partnerApplications, orders,
  type User, type UpsertUser, type Region, type InsertRegion,
  type Farmer, type InsertFarmer, type Product, type InsertProduct,
  type Route, type InsertRoute, type PartnerApplication, type InsertPartnerApplication,
  type Order, type InsertOrder,
} from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  // Users (Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;

  // Regions
  getRegions(): Promise<Region[]>;
  getRegionBySlug(slug: string): Promise<Region | undefined>;
  createRegion(region: InsertRegion): Promise<Region>;

  // Farmers
  getFarmers(): Promise<Farmer[]>;
  getFarmerById(id: string): Promise<Farmer | undefined>;
  createFarmer(farmer: InsertFarmer): Promise<Farmer>;

  // Products
  getProducts(): Promise<Product[]>;
  getProductById(id: string): Promise<Product | undefined>;
  getProductsByCategory(category: string): Promise<Product[]>;
  createProduct(product: InsertProduct): Promise<Product>;

  // Routes
  getRoutes(): Promise<Route[]>;
  getRoutesByRegion(regionId: string): Promise<Route[]>;
  createRoute(route: InsertRoute): Promise<Route>;

  // Partner Applications
  createPartnerApplication(app: InsertPartnerApplication): Promise<PartnerApplication>;
  getPartnerApplications(): Promise<PartnerApplication[]>;

  // Orders
  createOrder(order: InsertOrder): Promise<Order>;
  getOrdersByUser(userId: string): Promise<Order[]>;
}

export class DatabaseStorage implements IStorage {
  // Users
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({ target: users.id, set: { ...userData, updatedAt: new Date() } })
      .returning();
    return user;
  }

  // Regions
  async getRegions(): Promise<Region[]> {
    return db.select().from(regions);
  }

  async getRegionBySlug(slug: string): Promise<Region | undefined> {
    const [region] = await db.select().from(regions).where(eq(regions.slug, slug));
    return region;
  }

  async createRegion(region: InsertRegion): Promise<Region> {
    const [created] = await db.insert(regions).values(region).returning();
    return created;
  }

  // Farmers
  async getFarmers(): Promise<Farmer[]> {
    return db.select().from(farmers);
  }

  async getFarmerById(id: string): Promise<Farmer | undefined> {
    const [farmer] = await db.select().from(farmers).where(eq(farmers.id, id));
    return farmer;
  }

  async createFarmer(farmer: InsertFarmer): Promise<Farmer> {
    const [created] = await db.insert(farmers).values(farmer).returning();
    return created;
  }

  // Products
  async getProducts(): Promise<Product[]> {
    return db.select().from(products);
  }

  async getProductById(id: string): Promise<Product | undefined> {
    const [product] = await db.select().from(products).where(eq(products.id, id));
    return product;
  }

  async getProductsByCategory(category: string): Promise<Product[]> {
    return db.select().from(products).where(eq(products.category, category));
  }

  async createProduct(product: InsertProduct): Promise<Product> {
    const [created] = await db.insert(products).values(product).returning();
    return created;
  }

  // Routes
  async getRoutes(): Promise<Route[]> {
    return db.select().from(routes);
  }

  async getRoutesByRegion(regionId: string): Promise<Route[]> {
    return db.select().from(routes).where(eq(routes.regionId, regionId));
  }

  async createRoute(route: InsertRoute): Promise<Route> {
    const [created] = await db.insert(routes).values(route).returning();
    return created;
  }

  // Partner Applications
  async createPartnerApplication(app: InsertPartnerApplication): Promise<PartnerApplication> {
    const [created] = await db.insert(partnerApplications).values(app).returning();
    return created;
  }

  async getPartnerApplications(): Promise<PartnerApplication[]> {
    return db.select().from(partnerApplications);
  }

  // Orders
  async createOrder(order: InsertOrder): Promise<Order> {
    const [created] = await db.insert(orders).values(order).returning();
    return created;
  }

  async getOrdersByUser(userId: string): Promise<Order[]> {
    return db.select().from(orders).where(eq(orders.userId, userId));
  }
}

export const storage = new DatabaseStorage();
