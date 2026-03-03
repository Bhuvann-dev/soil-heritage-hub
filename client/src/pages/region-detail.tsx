import { useParams, Link } from "wouter";
import { MapPin, Calendar, Mountain, ArrowLeft, AlertTriangle, Download, Phone, Wrench, Shield, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useQuery } from "@tanstack/react-query";
import { Skeleton } from "@/components/ui/skeleton";
import type { Region } from "@shared/schema";

const fallbackRegions: Record<string, any> = {
  coorg: {
    name: "Coorg (Kodagu)", slug: "coorg",
    description: "Known as the 'Scotland of India', Coorg is a lush hill district in the Western Ghats of Karnataka. Famous for its aromatic coffee and spice plantations, cascading waterfalls, and the brave Kodava warrior community.",
    culturalSignificance: "The Kodava people have a rich warrior culture with distinct customs, language, and cuisine. The Puttari harvest festival and traditional Kolkali dances reflect their living heritage. The region hosts over 200 coffee estates and is the birthplace of General Cariappa, India's first Commander-in-Chief.",
    bestSeason: "October to March",
    terrain: "Hilly terrain with altitudes ranging 900–1,750m. Dense evergreen forests, coffee estates, and cardamom plantations.",
    travelConditions: "Roads are generally good but narrow and winding. 4WD recommended for remote estate trails. Avoid monsoon travel (Jun–Sep) due to landslide risk.",
    sustainableGuidelines: "Respect coffee estate boundaries. Do not pick plants or disturb wildlife. Support local guides from the community. Stay in certified eco-homestays. Carry waste back.",
    imageUrl: "https://images.unsplash.com/photo-1600001944646-4c36bac13e47?w=1400&q=80",
    medicalContacts: "District Hospital Madikeri: +91 8272 228011 | PHC Virajpet: +91 8274 252366",
    vehicleRepairContacts: "Madikeri Auto Works: +91 98451 23456 | Gonikoppal Garage: +91 94482 78901",
    emergencyContacts: "Police: 100 | Fire: 101 | Ambulance: 108 | District Emergency: +91 8272 229499",
    lat: "12.3375", lng: "75.8069",
  },
  chikkamagaluru: {
    name: "Chikkamagaluru", slug: "chikkamagaluru",
    description: "The birthplace of coffee in India, Chikkamagaluru is nestled in the shadows of the Mullayanagiri peak — Karnataka's highest. A land of ancient temples, tribal communities, and some of the world's most prized coffee beans.",
    culturalSignificance: "Chikkamagaluru has deep roots in Jain and Shaiva traditions. The Hoysala temple circuits, the legend of Bababudangiri Dargah (shared Hindu-Muslim heritage), and Malnad tribal communities make this region a living museum of Karnataka's syncretic culture.",
    bestSeason: "September to February",
    terrain: "Mountain ranges with peaks up to 1,925m. Coffee and tea estates, shola forests, and cascading streams.",
    travelConditions: "Well-paved main roads. Estate roads may be rough. Gentle 4WD required for Kudremukh range trails. Winter mornings can have thick fog — proceed cautiously.",
    sustainableGuidelines: "Purchase coffee only from certified growers. Book guided forest treks through the Forest Department. Minimize plastic; carry reusable water bottles. No campfires in forest zones.",
    imageUrl: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=1400&q=80",
    medicalContacts: "Chikkamagaluru District Hospital: +91 8262 220400 | Community Health Centre Koppa: +91 8265 220050",
    vehicleRepairContacts: "Chikkamagaluru Auto Service: +91 99001 34567 | Estate Road Repairs: +91 94483 45678",
    emergencyContacts: "Police: 100 | Ambulance: 108 | Forest Guard: +91 8262 220100 | Disaster Management: +91 8262 220400",
    lat: "13.3161", lng: "75.7720",
  },
  "western-ghats": {
    name: "Western Ghats Belt", slug: "western-ghats",
    description: "A UNESCO World Heritage Landscape and one of the world's eight biodiversity hotspots. The Karnataka Western Ghats belt is home to over 5,000 species of flowering plants, indigenous communities, and sacred forest groves.",
    culturalSignificance: "The Soligas, Jenu Kurubas, and Kadu Kurubas are the indigenous custodians of this biodiversity. Their traditional ecological knowledge — from medicinal plants to forest management — is invaluable and irreplaceable. Sacred groves (Devarakadus) are living conservation systems.",
    bestSeason: "November to April",
    terrain: "Dense evergreen and semi-evergreen forests, grasslands, rivers, and seasonal streams. Altitude varies 300–1,800m.",
    travelConditions: "Most areas accessible via state highways. Deep forest routes require Forest Department permits. Monsoon access restricted June–October. Leech-resistant socks recommended.",
    sustainableGuidelines: "All forest visits require Forest Department permits. Strictly no plastic. Hire indigenous guides only. Do not disturb wildlife. No flash photography of tribal members. Do not collect plants or minerals.",
    imageUrl: "https://images.unsplash.com/photo-1528495612343-9ca9f4a4de28?w=1400&q=80",
    medicalContacts: "PHC Nagarhole: +91 8228 252100 | Hassan District Hospital: +91 8172 268000",
    vehicleRepairContacts: "Sakleshpur Service: +91 81175 67890 | Gundlupet Auto: +91 97421 23456",
    emergencyContacts: "Police: 100 | Forest Department: +91 8228 252234 | Wildlife SOS: +91 9871963535 | Ambulance: 108",
    lat: "12.0827", lng: "76.2145",
  },
};

const travelGuidelines = [
  "Carry sufficient water and food — remote areas have limited shops",
  "Inform someone of your route and expected return time",
  "Download offline maps before departing connectivity zones",
  "Respect private farmland and cultural sites",
  "Keep engine noise low near wildlife corridors",
  "Support local guides and purchases over outside vendors",
];

export default function RegionDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { data: regions, isLoading } = useQuery<Region[]>({ queryKey: ["/api/regions"] });

  const apiRegion = regions?.find((r) => r.slug === slug);
  const region = apiRegion || fallbackRegions[slug || ""] || null;

  if (isLoading) {
    return (
      <div className="min-h-screen pt-16">
        <Skeleton className="h-96 w-full" />
        <div className="max-w-4xl mx-auto px-4 py-12 space-y-4">
          <Skeleton className="h-10 w-2/3" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
        </div>
      </div>
    );
  }

  if (!region) {
    return (
      <div className="min-h-screen pt-16 flex items-center justify-center">
        <div className="text-center">
          <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h2 className="font-serif text-2xl font-bold mb-2">Region Not Found</h2>
          <p className="text-muted-foreground mb-6">The region you're looking for doesn't exist yet.</p>
          <Link href="/explore">
            <Button>Back to Explore</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
      <div className="relative h-96 overflow-hidden">
        <img src={region.imageUrl} alt={region.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <Link href="/explore">
            <Button
              variant="outline"
              size="sm"
              className="mb-4 border-white/30 text-white bg-white/10 gap-2"
              data-testid="button-back-explore"
            >
              <ArrowLeft className="w-3 h-3" />
              All Regions
            </Button>
          </Link>
          <h1 className="font-serif text-5xl font-bold text-white mb-2">{region.name}</h1>
          <div className="flex flex-wrap gap-4 text-white/75 text-sm">
            {region.bestSeason && (
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                Best Season: {region.bestSeason}
              </span>
            )}
            {region.terrain && (
              <span className="flex items-center gap-1">
                <Mountain className="w-4 h-4" />
                {region.terrain?.substring(0, 50)}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Overview */}
            <section>
              <h2 className="font-serif text-2xl font-bold text-foreground mb-4">Overview</h2>
              <p className="text-muted-foreground leading-relaxed">{region.description}</p>
            </section>

            <Separator />

            {/* Cultural Significance */}
            {region.culturalSignificance && (
              <section>
                <h2 className="font-serif text-2xl font-bold text-foreground mb-4">Cultural Significance</h2>
                <p className="text-muted-foreground leading-relaxed">{region.culturalSignificance}</p>
              </section>
            )}

            <Separator />

            {/* Terrain & Travel */}
            {region.travelConditions && (
              <section>
                <h2 className="font-serif text-2xl font-bold text-foreground mb-4">Terrain & Travel Conditions</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">{region.terrain}</p>
                <p className="text-muted-foreground leading-relaxed">{region.travelConditions}</p>
              </section>
            )}

            <Separator />

            {/* Sustainable Travel */}
            <section>
              <h2 className="font-serif text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
                <Leaf className="w-5 h-5 text-primary" />
                Sustainable Travel Guidelines
              </h2>
              {region.sustainableGuidelines && (
                <p className="text-muted-foreground leading-relaxed mb-4">{region.sustainableGuidelines}</p>
              )}
              <ul className="space-y-2">
                {travelGuidelines.map((g, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-primary text-xs font-bold">{i + 1}</span>
                    </div>
                    {g}
                  </li>
                ))}
              </ul>
            </section>

            {/* Map Placeholder */}
            <section>
              <h2 className="font-serif text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-accent" />
                Interactive Map
              </h2>
              <div className="rounded-lg border border-border bg-muted h-64 flex items-center justify-center" data-testid="map-placeholder">
                <div className="text-center">
                  <MapPin className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
                  <p className="text-muted-foreground font-medium">Interactive Map</p>
                  <p className="text-muted-foreground text-sm mt-1">
                    {region.lat && region.lng ? `${region.lat}°N, ${region.lng}°E` : "Coordinates loading..."}
                  </p>
                  <Button variant="outline" size="sm" className="mt-4 gap-2" data-testid="button-download-map">
                    <Download className="w-3 h-3" />
                    Download Offline Map
                  </Button>
                </div>
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            {/* Emergency Info */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-destructive" />
                  Emergency Contacts
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1 flex items-center gap-1">
                    <Phone className="w-3 h-3" /> Medical
                  </p>
                  <p className="text-sm text-foreground leading-relaxed">{region.medicalContacts || "District Hospital: 108"}</p>
                </div>
                <Separator />
                <div>
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1 flex items-center gap-1">
                    <Wrench className="w-3 h-3" /> Vehicle Repair
                  </p>
                  <p className="text-sm text-foreground leading-relaxed">{region.vehicleRepairContacts || "Contact local police for assistance"}</p>
                </div>
                <Separator />
                <div>
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1 flex items-center gap-1">
                    <Shield className="w-3 h-3" /> Emergency Services
                  </p>
                  <p className="text-sm text-foreground leading-relaxed">{region.emergencyContacts || "Police: 100 | Ambulance: 108 | Fire: 101"}</p>
                </div>
              </CardContent>
            </Card>

            {/* Quick Info */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Quick Info</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex items-start justify-between gap-2">
                  <span className="text-muted-foreground">Best Season</span>
                  <span className="text-foreground font-medium text-right">{region.bestSeason || "Year-round"}</span>
                </div>
                <Separator />
                <div className="flex items-start justify-between gap-2">
                  <span className="text-muted-foreground">Terrain</span>
                  <span className="text-foreground font-medium text-right max-w-[140px]">{region.terrain?.substring(0, 40) || "Varied"}</span>
                </div>
                <Separator />
                <div className="flex items-start justify-between gap-2">
                  <span className="text-muted-foreground">Access</span>
                  <Badge className="bg-primary/10 text-primary border-primary/20 text-xs">Verified Route</Badge>
                </div>
              </CardContent>
            </Card>

            {/* Actions */}
            <div className="space-y-2">
              <Button className="w-full gap-2" data-testid="button-download-offline-map">
                <Download className="w-4 h-4" />
                Download Offline Map
              </Button>
              <Link href="/shop">
                <Button variant="outline" className="w-full gap-2" data-testid="button-shop-region">
                  Shop Products from {region.name?.split(" ")[0]}
                </Button>
              </Link>
              <Link href="/safe-travel">
                <Button variant="outline" className="w-full gap-2" data-testid="button-safe-travel">
                  <Shield className="w-4 h-4" />
                  Safe Travel Guide
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
