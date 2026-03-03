import { Link } from "wouter";
import { ArrowRight, MapPin, ShoppingBag, Handshake, Users, Route, Briefcase, Globe, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import type { Region, Farmer, Product } from "@shared/schema";

const impactStats = [
  { value: "2,400+", label: "Farmers Onboarded" },
  { value: "180+", label: "Verified Routes" },
  { value: "8,700+", label: "Local Jobs Supported" },
  { value: "32", label: "Cultural Regions Covered" },
];

const howItWorks = [
  {
    icon: MapPin,
    step: "01",
    title: "Explore Verified Regions",
    description: "Discover curated, GPS-verified routes across Karnataka's rural heartlands — from coffee estates to misty hill villages.",
  },
  {
    icon: Users,
    step: "02",
    title: "Connect with Local Producers",
    description: "Meet farmers, artisans, and local service providers who share their stories, land, and harvest with you.",
  },
  {
    icon: Route,
    step: "03",
    title: "Travel Safely & Responsibly",
    description: "Access emergency networks, offline maps, and responsible travel guidelines so your journey uplifts communities.",
  },
];

const featuredRegions = [
  {
    name: "Coorg",
    slug: "coorg",
    description: "Karnataka's Scotland — misty coffee estates, cascading waterfalls, and warrior heritage await in this emerald hill district.",
    image: "https://images.unsplash.com/photo-1600001944646-4c36bac13e47?w=800&q=80",
    badge: "Coffee Country",
  },
  {
    name: "Chikkamagaluru",
    slug: "chikkamagaluru",
    description: "Where Karnataka's finest coffee is grown amidst the towering peaks of the Mullayanagiri range and ancient temples.",
    image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&q=80",
    badge: "Tribal Heritage",
  },
  {
    name: "Western Ghats Belt",
    slug: "western-ghats",
    description: "A UNESCO World Heritage biodiversity hotspot — pristine forests, endemic wildlife, and indigenous farming communities.",
    image: "https://images.unsplash.com/photo-1528495612343-9ca9f4a4de28?w=800&q=80",
    badge: "Biodiversity",
  },
];

export default function Home() {
  const { data: regions } = useQuery<Region[]>({ queryKey: ["/api/regions"] });
  const { data: products } = useQuery<Product[]>({ queryKey: ["/api/products"] });

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1587474260584-136574528ed5?w=1920&q=80')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />

        <div className="relative z-10 text-center px-4 sm:px-6 max-w-5xl mx-auto">
          <Badge className="mb-6 bg-accent/90 text-accent-foreground border-none text-xs tracking-widest uppercase px-4 py-1">
            Karnataka, India
          </Badge>
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
            Discover the Soul
            <span className="block text-amber-300/90">of Karnataka</span>
          </h1>
          <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed mb-10">
            Explore responsibly. Travel deeper. Support local communities.
            A technology-driven platform connecting you to rural Karnataka's authentic soul.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/explore">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground px-8 gap-2"
                data-testid="button-hero-explore"
              >
                Explore Regions
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link href="/shop">
              <Button
                size="lg"
                variant="outline"
                className="border-white/40 text-white bg-white/10 backdrop-blur-sm px-8 gap-2"
                data-testid="button-hero-shop"
              >
                <ShoppingBag className="w-4 h-4" />
                Shop Authentic Products
              </Button>
            </Link>
            <Link href="/partner">
              <Button
                size="lg"
                variant="outline"
                className="border-white/40 text-white bg-white/10 backdrop-blur-sm px-8 gap-2"
                data-testid="button-hero-partner"
              >
                <Handshake className="w-4 h-4" />
                Partner With Us
              </Button>
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50">
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-white/40 to-transparent" />
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <Badge className="mb-4 bg-accent/10 text-accent border-accent/20 text-xs tracking-widest uppercase">
              About ISoul
            </Badge>
            <h2 className="font-serif text-4xl font-bold text-foreground mb-6">
              Where Technology Meets Tradition
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              ISoul is a government-supported, technology-enabled sustainable rural exploration platform
              that connects conscious travelers with Karnataka's living culture. We verify rural routes,
              digitize farmer livelihoods, document indigenous knowledge, and create responsible economic
              pathways — so every journey becomes a positive force for rural communities.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <Badge className="mb-4 bg-accent/10 text-accent border-accent/20 text-xs tracking-widest uppercase">
              How It Works
            </Badge>
            <h2 className="font-serif text-4xl font-bold text-foreground">
              Three Steps to Meaningful Travel
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {howItWorks.map((item) => (
              <div key={item.step} className="relative">
                <div className="flex flex-col items-start gap-4 p-8 rounded-lg bg-card border border-card-border hover-elevate transition-shadow duration-300">
                  <div className="flex items-center gap-4 w-full">
                    <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-6 h-6 text-primary" />
                    </div>
                    <span className="font-serif text-5xl font-bold text-primary/10">{item.step}</span>
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-foreground">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Snapshot */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <Badge className="mb-4 bg-accent/20 text-accent-foreground border-accent/30 text-xs tracking-widest uppercase">
              Our Impact
            </Badge>
            <h2 className="font-serif text-4xl font-bold">
              Measurable Change, Rooted in Purpose
            </h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {impactStats.map((stat) => (
              <div
                key={stat.label}
                className="text-center"
                data-testid={`stat-${stat.label.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <p className="font-serif text-5xl font-bold text-accent mb-2">{stat.value}</p>
                <p className="text-primary-foreground/70 text-sm tracking-wide">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Regions */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-14 flex-wrap gap-4">
            <div>
              <Badge className="mb-4 bg-accent/10 text-accent border-accent/20 text-xs tracking-widest uppercase">
                Featured Destinations
              </Badge>
              <h2 className="font-serif text-4xl font-bold text-foreground">
                Start Your Journey Here
              </h2>
            </div>
            <Link href="/explore">
              <Button variant="outline" className="gap-2" data-testid="button-view-all-regions">
                View All Regions
                <ChevronRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {(regions && regions.length > 0 ? regions.slice(0, 3) : featuredRegions).map((region: any) => (
              <Link href={`/explore/${region.slug}`} key={region.name}>
                <div
                  className="group rounded-lg overflow-hidden bg-card border border-card-border hover-elevate transition-all duration-300 cursor-pointer"
                  data-testid={`card-region-${region.slug || region.name.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={region.imageUrl || region.image}
                      alt={region.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <Badge className="absolute top-3 left-3 bg-accent/90 text-accent-foreground border-none text-xs">
                      {region.badge || region.bestSeason || "Explore"}
                    </Badge>
                  </div>
                  <div className="p-5">
                    <h3 className="font-serif text-xl font-semibold text-foreground mb-2">{region.name}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3 mb-4">
                      {region.description}
                    </p>
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full gap-2"
                      data-testid={`button-explore-${region.slug || region.name.toLowerCase().replace(/\s+/g, "-")}`}
                    >
                      Explore Region
                      <ArrowRight className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Sustainability Banner */}
      <section className="py-16 bg-secondary/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4 bg-accent/10 text-accent border-accent/20 text-xs tracking-widest uppercase">
                Our Commitment
              </Badge>
              <h2 className="font-serif text-4xl font-bold text-foreground mb-4">
                Sustainability at the Core
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Every route we verify, every farmer we onboard, and every product we list is guided
                by a core principle: rural communities must be the primary beneficiaries of tourism.
                ISoul is built on the belief that travel can be a catalyst for economic equity and
                cultural preservation.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Globe, label: "Carbon-Conscious Routes" },
                  { icon: Users, label: "Community-Led Initiatives" },
                  { icon: Briefcase, label: "Fair Farmer Compensation" },
                  { icon: MapPin, label: "Heritage Documentation" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-4 h-4 text-primary" />
                    </div>
                    <span className="text-sm text-foreground font-medium">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative rounded-lg overflow-hidden h-80">
              <img
                src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&q=80"
                alt="Sustainable farming in Karnataka"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-primary/20" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-primary text-primary-foreground p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-10"
              style={{ backgroundImage: "url('https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1200&q=60')", backgroundSize: "cover" }}
            />
            <div className="relative z-10">
              <h2 className="font-serif text-4xl font-bold mb-4">
                Ready to Experience Karnataka's Soul?
              </h2>
              <p className="text-primary-foreground/75 max-w-xl mx-auto mb-8 text-lg">
                Join thousands of conscious travelers who have discovered the authentic heart
                of India's cultural and agricultural heartland.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link href="/explore">
                  <Button size="lg" className="bg-accent text-accent-foreground px-8" data-testid="button-cta-explore">
                    Begin Exploring
                  </Button>
                </Link>
                <Link href="/partner">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-white/30 text-white bg-white/10 px-8"
                    data-testid="button-cta-partner"
                  >
                    Partner With ISoul
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
