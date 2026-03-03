import { sql, relations } from "drizzle-orm";
import { pgTable, text, varchar, integer, numeric, jsonb, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export * from "./models/auth";

// Regions table
export const regions = pgTable("regions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  description: text("description").notNull(),
  culturalSignificance: text("cultural_significance"),
  bestSeason: text("best_season"),
  terrain: text("terrain"),
  travelConditions: text("travel_conditions"),
  sustainableGuidelines: text("sustainable_guidelines"),
  imageUrl: text("image_url"),
  lat: numeric("lat"),
  lng: numeric("lng"),
  medicalContacts: text("medical_contacts"),
  vehicleRepairContacts: text("vehicle_repair_contacts"),
  emergencyContacts: text("emergency_contacts"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertRegionSchema = createInsertSchema(regions).omit({ id: true, createdAt: true });
export type InsertRegion = z.infer<typeof insertRegionSchema>;
export type Region = typeof regions.$inferSelect;

// Farmers table
export const farmers = pgTable("farmers", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  region: text("region").notNull(),
  productGrown: text("product_grown").notNull(),
  traditionalPractices: text("traditional_practices"),
  testimonial: text("testimonial"),
  imageUrl: text("image_url"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertFarmerSchema = createInsertSchema(farmers).omit({ id: true, createdAt: true });
export type InsertFarmer = z.infer<typeof insertFarmerSchema>;
export type Farmer = typeof farmers.$inferSelect;

// Products table
export const products = pgTable("products", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  category: text("category").notNull(),
  originRegion: text("origin_region").notNull(),
  harvestSeason: text("harvest_season"),
  soilType: text("soil_type"),
  price: numeric("price", { precision: 10, scale: 2 }).notNull(),
  imageUrl: text("image_url"),
  description: text("description"),
  farmerId: varchar("farmer_id").references(() => farmers.id),
  inStock: boolean("in_stock").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertProductSchema = createInsertSchema(products).omit({ id: true, createdAt: true });
export type InsertProduct = z.infer<typeof insertProductSchema>;
export type Product = typeof products.$inferSelect;

// Routes table
export const routes = pgTable("routes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  regionId: varchar("region_id").references(() => regions.id),
  description: text("description"),
  difficulty: text("difficulty"),
  distance: text("distance"),
  duration: text("duration"),
  emergencyContacts: jsonb("emergency_contacts"),
  highlights: text("highlights"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertRouteSchema = createInsertSchema(routes).omit({ id: true, createdAt: true });
export type InsertRoute = z.infer<typeof insertRouteSchema>;
export type Route = typeof routes.$inferSelect;

// Partner applications table
export const partnerApplications = pgTable("partner_applications", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  type: text("type").notNull(), // 'farmer' | 'service_provider'
  name: text("name").notNull(),
  region: text("region").notNull(),
  cropOrProduct: text("crop_or_product"),
  serviceType: text("service_type"),
  contact: text("contact").notNull(),
  message: text("message"),
  status: text("status").default("pending"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertPartnerApplicationSchema = createInsertSchema(partnerApplications).omit({ id: true, createdAt: true, status: true });
export type InsertPartnerApplication = z.infer<typeof insertPartnerApplicationSchema>;
export type PartnerApplication = typeof partnerApplications.$inferSelect;

// Orders table
export const orders = pgTable("orders", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id"),
  items: jsonb("items").notNull(),
  total: numeric("total", { precision: 10, scale: 2 }).notNull(),
  status: text("status").default("pending"),
  shippingAddress: jsonb("shipping_address"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertOrderSchema = createInsertSchema(orders).omit({ id: true, createdAt: true });
export type InsertOrder = z.infer<typeof insertOrderSchema>;
export type Order = typeof orders.$inferSelect;

// Relations
export const farmersRelations = relations(farmers, ({ many }) => ({
  products: many(products),
}));

export const productsRelations = relations(products, ({ one }) => ({
  farmer: one(farmers, { fields: [products.farmerId], references: [farmers.id] }),
}));

export const routesRelations = relations(routes, ({ one }) => ({
  region: one(regions, { fields: [routes.regionId], references: [regions.id] }),
}));
