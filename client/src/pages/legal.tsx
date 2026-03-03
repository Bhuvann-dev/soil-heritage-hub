import { Link } from "wouter";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Leaf, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

function LegalLayout({ title, badge, children }: { title: string; badge: string; children: React.ReactNode }) {
  return (
    <div className="min-h-screen pt-16">
      <div className="relative h-48 bg-primary flex items-center justify-center">
        <div className="text-center text-white">
          <Badge className="mb-3 bg-accent/90 text-accent-foreground border-none text-xs tracking-widest uppercase">{badge}</Badge>
          <h1 className="font-serif text-4xl font-bold">{title}</h1>
        </div>
      </div>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
        <Link href="/">
          <Button variant="outline" size="sm" className="gap-2 mb-8">
            <ArrowLeft className="w-3 h-3" />
            Back to Home
          </Button>
        </Link>
        <div className="prose prose-stone max-w-none text-foreground">
          {children}
        </div>
      </div>
    </div>
  );
}

export function PrivacyPolicy() {
  return (
    <LegalLayout title="Privacy Policy" badge="Legal">
      <p className="text-muted-foreground text-sm">Last updated: March 1, 2026</p>
      <Separator className="my-4" />
      <h2 className="font-serif text-2xl font-bold text-foreground mt-6 mb-3">1. Introduction</h2>
      <p className="text-muted-foreground leading-relaxed mb-4">
        ISoul ("we," "our," or "us") is committed to protecting your personal information and your right to privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our platform.
      </p>
      <h2 className="font-serif text-2xl font-bold text-foreground mt-6 mb-3">2. Information We Collect</h2>
      <p className="text-muted-foreground leading-relaxed mb-2">We collect information you provide directly:</p>
      <ul className="list-disc pl-6 text-muted-foreground space-y-1 mb-4">
        <li>Account registration information (name, email, phone)</li>
        <li>Profile information and travel preferences</li>
        <li>Order and shipping information</li>
        <li>Partner registration details (farmers and service providers)</li>
        <li>Communications with our support team</li>
      </ul>
      <h2 className="font-serif text-2xl font-bold text-foreground mt-6 mb-3">3. How We Use Your Information</h2>
      <ul className="list-disc pl-6 text-muted-foreground space-y-1 mb-4">
        <li>To process and fulfill your orders</li>
        <li>To verify and onboard farmer and service provider partners</li>
        <li>To improve our platform and services</li>
        <li>To send service-related notifications</li>
        <li>To comply with legal obligations</li>
      </ul>
      <h2 className="font-serif text-2xl font-bold text-foreground mt-6 mb-3">4. Data Security</h2>
      <p className="text-muted-foreground leading-relaxed mb-4">
        We implement appropriate technical and organizational measures to protect your personal data against unauthorized access, alteration, disclosure, or destruction. All payment transactions are processed through PCI-DSS compliant payment gateways.
      </p>
      <h2 className="font-serif text-2xl font-bold text-foreground mt-6 mb-3">5. Contact Us</h2>
      <p className="text-muted-foreground leading-relaxed">
        For privacy inquiries, contact our Data Protection Officer at privacy@isoul.in or write to: ISoul Platform, 100 MG Road, Bengaluru – 560001, Karnataka, India.
      </p>
    </LegalLayout>
  );
}

export function TermsOfUse() {
  return (
    <LegalLayout title="Terms of Use" badge="Legal">
      <p className="text-muted-foreground text-sm">Last updated: March 1, 2026</p>
      <Separator className="my-4" />
      <h2 className="font-serif text-2xl font-bold text-foreground mt-6 mb-3">1. Acceptance of Terms</h2>
      <p className="text-muted-foreground leading-relaxed mb-4">
        By accessing and using the ISoul platform, you accept and agree to be bound by these Terms of Use. If you do not agree, please do not use our platform.
      </p>
      <h2 className="font-serif text-2xl font-bold text-foreground mt-6 mb-3">2. Platform Use</h2>
      <p className="text-muted-foreground leading-relaxed mb-2">You agree to use ISoul only for lawful purposes and in accordance with these terms. You must not:</p>
      <ul className="list-disc pl-6 text-muted-foreground space-y-1 mb-4">
        <li>Misrepresent your identity or affiliation</li>
        <li>Use the platform to harass, harm, or exploit rural communities</li>
        <li>Attempt to reverse-engineer or copy our platform</li>
        <li>Violate any applicable local, state, or national law</li>
      </ul>
      <h2 className="font-serif text-2xl font-bold text-foreground mt-6 mb-3">3. E-Commerce Terms</h2>
      <p className="text-muted-foreground leading-relaxed mb-4">
        All products are authentic, farm-origin goods. ISoul acts as a marketplace facilitator. We guarantee product authenticity and support a 7-day return policy for quality issues. Shipping timelines are estimates and may vary.
      </p>
      <h2 className="font-serif text-2xl font-bold text-foreground mt-6 mb-3">4. Intellectual Property</h2>
      <p className="text-muted-foreground leading-relaxed mb-4">
        All content on ISoul — including farmer stories, route maps, cultural documentation, images, and text — is protected by copyright. You may not reproduce or redistribute without explicit written permission.
      </p>
      <h2 className="font-serif text-2xl font-bold text-foreground mt-6 mb-3">5. Governing Law</h2>
      <p className="text-muted-foreground leading-relaxed">
        These Terms shall be governed by the laws of India. Disputes shall be subject to the exclusive jurisdiction of courts in Bengaluru, Karnataka.
      </p>
    </LegalLayout>
  );
}

export function ResponsibleTravelPolicy() {
  return (
    <LegalLayout title="Responsible Travel Policy" badge="Our Commitment">
      <p className="text-muted-foreground text-sm">Effective: January 1, 2025</p>
      <Separator className="my-4" />
      <p className="text-muted-foreground leading-relaxed mb-6">
        ISoul's Responsible Travel Policy is our binding commitment to ensuring that rural tourism creates positive outcomes for communities, ecosystems, and cultures — not harm.
      </p>
      <h2 className="font-serif text-2xl font-bold text-foreground mt-6 mb-3">1. Community First Principle</h2>
      <p className="text-muted-foreground leading-relaxed mb-4">
        Rural communities are not tourist attractions. They are hosts. All ISoul travel experiences require prior community consent and must generate direct economic benefit to local residents. At least 70% of guide fees must be retained by local community members.
      </p>
      <h2 className="font-serif text-2xl font-bold text-foreground mt-6 mb-3">2. Environmental Standards</h2>
      <ul className="list-disc pl-6 text-muted-foreground space-y-1 mb-4">
        <li>No single-use plastic in verified ISoul zones</li>
        <li>All campsites must follow zero-trace principles</li>
        <li>No off-road motorized access to forest zones</li>
        <li>Wildlife viewing must maintain IUCN-recommended distances</li>
      </ul>
      <h2 className="font-serif text-2xl font-bold text-foreground mt-6 mb-3">3. Cultural Respect Guidelines</h2>
      <ul className="list-disc pl-6 text-muted-foreground space-y-1 mb-4">
        <li>Always seek permission before photographing community members</li>
        <li>Dress modestly at religious and cultural sites</li>
        <li>Do not commercialize indigenous knowledge without community consent</li>
        <li>Support local cultural performances, not commodified imitations</li>
      </ul>
      <h2 className="font-serif text-2xl font-bold text-foreground mt-6 mb-3">4. Economic Justice</h2>
      <p className="text-muted-foreground leading-relaxed mb-4">
        ISoul is committed to fair trade principles. All products on our platform are priced to reflect their true value — including the farmer's labor, ecological services, and cultural knowledge embedded in traditional practices.
      </p>
      <h2 className="font-serif text-2xl font-bold text-foreground mt-6 mb-3">5. Reporting Violations</h2>
      <p className="text-muted-foreground leading-relaxed">
        Travelers who witness responsible travel policy violations can report them at ethics@isoul.in. We take all reports seriously and will act within 48 hours.
      </p>
    </LegalLayout>
  );
}

export function SustainabilityCommitment() {
  return (
    <LegalLayout title="Sustainability Commitment" badge="Environment">
      <div className="flex items-center gap-3 mb-6 p-4 bg-primary/5 rounded-lg border border-primary/10">
        <Leaf className="w-6 h-6 text-primary" />
        <p className="text-sm text-foreground font-medium">
          ISoul is a signatory to the UN Sustainable Tourism Pledge and the Karnataka Responsible Tourism Charter.
        </p>
      </div>
      <h2 className="font-serif text-2xl font-bold text-foreground mt-6 mb-3">Our 2030 Sustainability Goals</h2>
      <div className="space-y-4 mb-6">
        {[
          { goal: "Carbon Neutral Operations by 2027", desc: "Offsetting all direct emissions through community-led reforestation in the Western Ghats" },
          { goal: "10,000 Farmers Digitized by 2028", desc: "Bringing economic dignity and direct market access to rural farming families" },
          { goal: "500 Verified Routes by 2029", desc: "Comprehensive GPS-mapped rural route coverage across all Karnataka districts" },
          { goal: "Zero Plastic Travel Zones by 2026", desc: "ISoul-certified regions will be entirely single-use plastic free" },
        ].map((item) => (
          <div key={item.goal} className="p-4 rounded-md bg-card border border-card-border">
            <h3 className="font-semibold text-foreground mb-1">{item.goal}</h3>
            <p className="text-muted-foreground text-sm">{item.desc}</p>
          </div>
        ))}
      </div>
      <h2 className="font-serif text-2xl font-bold text-foreground mt-6 mb-3">Annual Impact Reports</h2>
      <p className="text-muted-foreground leading-relaxed">
        ISoul publishes a comprehensive Annual Impact Report every January. Our 2025 report documented ₹4.2 Crore in rural income, 2,400 farmer livelihoods supported, and 620 cultural stories preserved. Read the full report at reports.isoul.in.
      </p>
    </LegalLayout>
  );
}
