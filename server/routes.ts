import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, registerAuthRoutes } from "./replit_integrations/auth";
import { insertPartnerApplicationSchema, insertOrderSchema } from "@shared/schema";
import { z } from "zod";

async function seedData() {
  try {
    const existingRegions = await storage.getRegions();
    if (existingRegions.length > 0) return;

    // Seed Regions
    const coorg = await storage.createRegion({
      name: "Coorg",
      slug: "coorg",
      description: "Karnataka's Scotland — misty coffee estates, cascading waterfalls, and warrior heritage await in this emerald hill district.",
      culturalSignificance: "The Kodava people have a rich warrior culture with distinct customs, language, and cuisine. The Puttari harvest festival and traditional Kolkali dances reflect their living heritage.",
      bestSeason: "October to March",
      terrain: "Hilly terrain with altitudes ranging 900–1,750m. Dense evergreen forests and coffee estates.",
      travelConditions: "Roads are generally good but narrow and winding. 4WD recommended for remote estate trails.",
      sustainableGuidelines: "Respect coffee estate boundaries. Support local guides from the community. Stay in certified eco-homestays.",
      imageUrl: "https://images.unsplash.com/photo-1600001944646-4c36bac13e47?w=800&q=80",
      lat: "12.3375", lng: "75.8069",
      medicalContacts: "District Hospital Madikeri: +91 8272 228011",
      vehicleRepairContacts: "Madikeri Auto Works: +91 98451 23456",
      emergencyContacts: "Police: 100 | Ambulance: 108 | Fire: 101",
    });

    const chikka = await storage.createRegion({
      name: "Chikkamagaluru",
      slug: "chikkamagaluru",
      description: "Where Karnataka's finest coffee is grown amidst the towering peaks of the Mullayanagiri range and ancient temples.",
      culturalSignificance: "Ancient Jain and Hindu temple circuits, Malnad tribal communities, and the legend of Bababudangiri Dargah shared heritage.",
      bestSeason: "September to February",
      terrain: "Mountain ranges with peaks up to 1,925m. Coffee and tea estates, shola forests.",
      travelConditions: "Well-paved main roads. Estate roads may be rough. Gentle 4WD required for Kudremukh range trails.",
      sustainableGuidelines: "Purchase coffee only from certified growers. Book guided forest treks through the Forest Department.",
      imageUrl: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&q=80",
      lat: "13.3161", lng: "75.7720",
      medicalContacts: "Chikkamagaluru District Hospital: +91 8262 220400",
      vehicleRepairContacts: "Chikkamagaluru Auto Service: +91 99001 34567",
      emergencyContacts: "Police: 100 | Ambulance: 108 | Forest Guard: +91 8262 220100",
    });

    const ghats = await storage.createRegion({
      name: "Western Ghats Belt",
      slug: "western-ghats",
      description: "A UNESCO World Heritage biodiversity hotspot — pristine forests, endemic wildlife, and indigenous farming communities.",
      culturalSignificance: "The Soligas, Jenu Kurubas, and Kadu Kurubas are the indigenous custodians. Sacred groves (Devarakadus) are living conservation systems.",
      bestSeason: "November to April",
      terrain: "Dense evergreen and semi-evergreen forests. Altitude varies 300–1,800m.",
      travelConditions: "Most areas accessible via state highways. Deep forest routes require Forest Department permits.",
      sustainableGuidelines: "All forest visits require Forest Department permits. Strictly no plastic. Hire indigenous guides only.",
      imageUrl: "https://images.unsplash.com/photo-1528495612343-9ca9f4a4de28?w=800&q=80",
      lat: "12.0827", lng: "76.2145",
      medicalContacts: "PHC Nagarhole: +91 8228 252100",
      vehicleRepairContacts: "Sakleshpur Service: +91 81175 67890",
      emergencyContacts: "Police: 100 | Forest Department: +91 8228 252234 | Wildlife SOS: 9871963535",
    });

    // Seed Farmers
    const farmer1 = await storage.createFarmer({
      name: "Rajan Nambiar",
      region: "Coorg",
      productGrown: "Arabica Coffee & Cardamom",
      traditionalPractices: "Third-generation shade-grown coffee farmer using traditional Kodava composting methods. Intercropping coffee with pepper, cardamom, and orange trees.",
      testimonial: "ISoul connected my family's estate to travelers who truly appreciate our heritage. Now my children want to continue farming — that is the greatest gift.",
      imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    });

    const farmer2 = await storage.createFarmer({
      name: "Kavitha Shetty",
      region: "Chikkamagaluru",
      productGrown: "Single-Origin Robusta Coffee",
      traditionalPractices: "Malnad-style wet processing with natural fermentation. Uses traditional wooden pulpers inherited from her grandfather. Practices rain-fed farming with zero synthetic inputs.",
      testimonial: "Before ISoul, my coffee traveled through 8 middlemen. Now travelers come to my estate. My income tripled.",
      imageUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
    });

    const farmer3 = await storage.createFarmer({
      name: "Basavanna Gowda",
      region: "Western Ghats Belt",
      productGrown: "Black Pepper & Vanilla",
      traditionalPractices: "Indigenous Soliga community farmer practicing forest-friendly harvesting. Collects wild honey and medicinal plants using 20-generation knowledge.",
      testimonial: "Our forest knowledge was being lost. ISoul helped document our practices and gave us dignity as custodians of the Ghats.",
      imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
    });

    // Seed Products
    await storage.createProduct({
      name: "Coorg Arabica Single Estate",
      category: "Coffee",
      originRegion: "Coorg",
      harvestSeason: "Nov–Jan",
      soilType: "Red Laterite",
      price: "680",
      description: "A smooth, full-bodied arabica with notes of dark chocolate, orange peel, and jasmine. Shade-grown at 1,200m.",
      imageUrl: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=600&q=80",
      farmerId: farmer1.id,
      inStock: true,
    });

    await storage.createProduct({
      name: "Malnad Wild Honey",
      category: "Handmade Goods",
      originRegion: "Western Ghats Belt",
      harvestSeason: "Feb–Mar",
      soilType: "Forest Floor",
      price: "420",
      description: "Raw, unfiltered wildflower honey harvested by Soliga community members from natural forest hives.",
      imageUrl: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=600&q=80",
      farmerId: farmer3.id,
      inStock: true,
    });

    await storage.createProduct({
      name: "Chikkamagaluru Robusta",
      category: "Coffee",
      originRegion: "Chikkamagaluru",
      harvestSeason: "Dec–Feb",
      soilType: "Loamy Highland Soil",
      price: "520",
      description: "Bold and earthy robusta from the shadow of Mullayanagiri. Wet-processed using century-old wooden pulpers.",
      imageUrl: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=600&q=80",
      farmerId: farmer2.id,
      inStock: true,
    });

    await storage.createProduct({
      name: "Karnataka Spice Blend (Malnad Masala)",
      category: "Spices",
      originRegion: "Sakleshpur",
      harvestSeason: "Year-round",
      soilType: "Alluvial Red Clay",
      price: "295",
      description: "A traditional 11-spice Malnad masala blend hand-ground on granite stones.",
      imageUrl: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600&q=80",
      inStock: true,
    });

    await storage.createProduct({
      name: "Nilgiri Green Tea",
      category: "Tea",
      originRegion: "Western Ghats Belt",
      harvestSeason: "Mar–May",
      soilType: "Sandy Loam",
      price: "380",
      description: "First-flush green tea with a delicate muscatel character. Grown organically at 1,600m.",
      imageUrl: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&q=80",
      inStock: true,
    });

    await storage.createProduct({
      name: "Malabar Black Pepper",
      category: "Spices",
      originRegion: "Western Ghats Belt",
      harvestSeason: "Dec–Jan",
      soilType: "Forest Clay",
      price: "340",
      description: "Sun-dried Malabar black pepper with deep heat and floral notes. Grown by Basavanna Gowda's family for 4 generations.",
      imageUrl: "https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=600&q=80",
      farmerId: farmer3.id,
      inStock: true,
    });

    await storage.createProduct({
      name: "Coorg Orange Marmalade",
      category: "Handmade Goods",
      originRegion: "Coorg",
      harvestSeason: "Jan–Feb",
      soilType: "Red Laterite",
      price: "260",
      description: "Traditional Kodava orange marmalade. No artificial preservatives. 150g glass jar.",
      imageUrl: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=600&q=80",
      farmerId: farmer1.id,
      inStock: true,
    });

    await storage.createProduct({
      name: "Western Ghats Vanilla Pods",
      category: "Spices",
      originRegion: "Western Ghats Belt",
      harvestSeason: "May–Jun",
      soilType: "Humus-Rich Forest Soil",
      price: "890",
      description: "Hand-pollinated vanilla pods from the Western Ghats. Intensely aromatic. 5-pod pack.",
      imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
      inStock: true,
    });

    console.log("Seed data created successfully");
  } catch (error) {
    console.error("Seed error:", error);
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Auth setup — MUST be first
  await setupAuth(app);
  registerAuthRoutes(app);

  // Seed database
  await seedData();

  // ─── Regions ───────────────────────────────────────────────────────
  app.get("/api/regions", async (_req, res) => {
    try {
      const data = await storage.getRegions();
      res.json(data);
    } catch (err) {
      res.status(500).json({ message: "Failed to fetch regions" });
    }
  });

  app.get("/api/regions/:slug", async (req, res) => {
    try {
      const region = await storage.getRegionBySlug(req.params.slug);
      if (!region) return res.status(404).json({ message: "Region not found" });
      res.json(region);
    } catch (err) {
      res.status(500).json({ message: "Failed to fetch region" });
    }
  });

  // ─── Farmers ───────────────────────────────────────────────────────
  app.get("/api/farmers", async (_req, res) => {
    try {
      const data = await storage.getFarmers();
      res.json(data);
    } catch (err) {
      res.status(500).json({ message: "Failed to fetch farmers" });
    }
  });

  app.get("/api/farmers/:id", async (req, res) => {
    try {
      const farmer = await storage.getFarmerById(req.params.id);
      if (!farmer) return res.status(404).json({ message: "Farmer not found" });
      res.json(farmer);
    } catch (err) {
      res.status(500).json({ message: "Failed to fetch farmer" });
    }
  });

  // ─── Products ──────────────────────────────────────────────────────
  app.get("/api/products", async (req, res) => {
    try {
      const { category } = req.query;
      const data = category
        ? await storage.getProductsByCategory(category as string)
        : await storage.getProducts();
      res.json(data);
    } catch (err) {
      res.status(500).json({ message: "Failed to fetch products" });
    }
  });

  app.get("/api/products/:id", async (req, res) => {
    try {
      const product = await storage.getProductById(req.params.id);
      if (!product) return res.status(404).json({ message: "Product not found" });
      res.json(product);
    } catch (err) {
      res.status(500).json({ message: "Failed to fetch product" });
    }
  });

  // ─── Routes ────────────────────────────────────────────────────────
  app.get("/api/routes", async (_req, res) => {
    try {
      const data = await storage.getRoutes();
      res.json(data);
    } catch (err) {
      res.status(500).json({ message: "Failed to fetch routes" });
    }
  });

  // ─── Partner Applications ──────────────────────────────────────────
  app.post("/api/partners", async (req, res) => {
    try {
      const parsed = insertPartnerApplicationSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Validation failed", errors: parsed.error.flatten() });
      }
      const application = await storage.createPartnerApplication(parsed.data);
      res.status(201).json(application);
    } catch (err) {
      res.status(500).json({ message: "Failed to submit application" });
    }
  });

  // ─── Orders ────────────────────────────────────────────────────────
  app.post("/api/orders", async (req, res) => {
    try {
      const userId = (req.user as any)?.claims?.sub || null;
      const orderData = { ...req.body, userId };
      const order = await storage.createOrder(orderData);
      res.status(201).json(order);
    } catch (err) {
      res.status(500).json({ message: "Failed to create order" });
    }
  });

  return httpServer;
}
