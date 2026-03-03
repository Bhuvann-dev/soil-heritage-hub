import { Shield, MapPin, Download, Radio, BookOpen, Users, Phone, AlertTriangle, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const verifiedRoutes = [
  { name: "Coorg Estate Circuit", distance: "48 km", difficulty: "Easy", region: "Coorg", guides: 8 },
  { name: "Mullayanagiri Trek Route", distance: "22 km", difficulty: "Moderate", region: "Chikkamagaluru", guides: 5 },
  { name: "Nagarhole Forest Drive", distance: "65 km", difficulty: "Easy", region: "Western Ghats", guides: 12 },
  { name: "Hampi Heritage Loop", distance: "34 km", difficulty: "Easy", region: "Hampi", guides: 15 },
  { name: "Kudremukh Forest Trail", distance: "18 km", difficulty: "Challenging", region: "Chikkamagaluru", guides: 4 },
  { name: "Agumbe Rainforest Route", distance: "27 km", difficulty: "Moderate", region: "Western Ghats", guides: 6 },
];

const responsibleGuidelines = [
  { icon: Shield, title: "Stay on Verified Routes", desc: "Only use ISoul-verified paths. Deviating can damage ecosystems and create safety risks." },
  { icon: Users, title: "Hire Local Guides", desc: "Local guides support community livelihoods and provide authentic, safe navigation." },
  { icon: Download, title: "Download Offline Maps", desc: "Cellular coverage is limited in forest zones. Download offline maps before departure." },
  { icon: Radio, title: "Share Your Itinerary", desc: "Share your planned route and expected return with someone responsible before you leave." },
  { icon: BookOpen, title: "Respect Cultural Norms", desc: "Dress modestly at religious sites. Ask permission before photographing community members." },
  { icon: AlertTriangle, title: "Leave No Trace", desc: "Carry all waste out. Do not collect plants, stones, or artifacts from natural areas." },
];

const difficultyColor: Record<string, string> = {
  Easy: "bg-green-500/10 text-green-700 border-green-200 dark:text-green-400",
  Moderate: "bg-amber-500/10 text-amber-700 border-amber-200 dark:text-amber-400",
  Challenging: "bg-red-500/10 text-red-700 border-red-200 dark:text-red-400",
};

export default function SafeTravel() {
  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
      <section className="relative h-72 flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=1400&q=80')" }}
        />
        <div className="absolute inset-0 bg-primary/75" />
        <div className="relative z-10 text-center text-white px-4">
          <Badge className="mb-3 bg-accent/90 text-accent-foreground border-none text-xs tracking-widest uppercase">
            Verified & Structured
          </Badge>
          <h1 className="font-serif text-5xl font-bold mb-3">Safe Travel & Navigation</h1>
          <p className="text-white/75 text-lg max-w-xl mx-auto">
            Every ISoul route is verified for safety, documented for emergencies, and supported by local networks.
          </p>
        </div>
      </section>

      {/* Status Banner */}
      <section className="bg-primary/5 border-b border-border py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-6 justify-center sm:justify-start text-sm">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500" />
              <span className="text-foreground font-medium">180+ Verified Routes Active</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500" />
              <span className="text-foreground font-medium">240+ Emergency Points Mapped</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-amber-500" />
              <span className="text-foreground font-medium">Monsoon Advisory: Jun–Sep Caution</span>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-12">
            {/* Verified Routes */}
            <section>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h2 className="font-serif text-2xl font-bold text-foreground">Verified Route Mapping</h2>
                  <p className="text-muted-foreground text-sm">GPS-verified, community-approved routes</p>
                </div>
              </div>
              <div className="space-y-3">
                {verifiedRoutes.map((route) => (
                  <Card key={route.name} className="hover-elevate transition-all duration-200">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between gap-4 flex-wrap">
                        <div>
                          <h3 className="font-medium text-foreground">{route.name}</h3>
                          <p className="text-sm text-muted-foreground mt-0.5">{route.region} · {route.distance}</p>
                        </div>
                        <div className="flex items-center gap-3 flex-wrap">
                          <Badge className={`text-xs border ${difficultyColor[route.difficulty]}`}>
                            {route.difficulty}
                          </Badge>
                          <span className="text-xs text-muted-foreground">{route.guides} local guides</span>
                          <Button size="sm" variant="outline" className="gap-1" data-testid={`button-download-route-${route.name.toLowerCase().replace(/\s+/g, "-")}`}>
                            <Download className="w-3 h-3" />
                            Offline Map
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            {/* Responsible Travel */}
            <section>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-md bg-accent/10 flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h2 className="font-serif text-2xl font-bold text-foreground">Responsible Travel Guidelines</h2>
                  <p className="text-muted-foreground text-sm">Our framework for ethical rural exploration</p>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {responsibleGuidelines.map((g) => (
                  <div key={g.title} className="flex gap-4 p-4 rounded-lg bg-card border border-card-border">
                    <div className="w-9 h-9 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <g.icon className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground text-sm mb-1">{g.title}</h4>
                      <p className="text-muted-foreground text-xs leading-relaxed">{g.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Network Coverage */}
            <section>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center">
                  <Radio className="w-5 h-5 text-primary" />
                </div>
                <h2 className="font-serif text-2xl font-bold text-foreground">Emergency Network Coverage</h2>
              </div>
              <div className="rounded-lg bg-muted h-52 flex items-center justify-center border border-border" data-testid="network-coverage-map">
                <div className="text-center">
                  <Radio className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
                  <p className="text-muted-foreground font-medium">Network Coverage Map</p>
                  <p className="text-muted-foreground text-sm mt-1">Emergency signal points across all regions</p>
                  <Button variant="outline" size="sm" className="mt-4 gap-2" data-testid="button-download-coverage">
                    <Download className="w-3 h-3" />
                    Download Coverage Data
                  </Button>
                </div>
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            {/* Emergency Numbers */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-destructive" />
                  National Emergency Numbers
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                {[
                  { label: "Police", number: "100" },
                  { label: "Ambulance", number: "108" },
                  { label: "Fire", number: "101" },
                  { label: "Tourist Helpline", number: "1363" },
                  { label: "Women's Helpline", number: "181" },
                  { label: "Disaster Management", number: "1077" },
                ].map((item, i) => (
                  <div key={item.label}>
                    {i > 0 && <Separator />}
                    <div className="flex justify-between items-center pt-1">
                      <span className="text-muted-foreground">{item.label}</span>
                      <a href={`tel:${item.number}`} className="font-bold text-accent flex items-center gap-1">
                        <Phone className="w-3 h-3" />
                        {item.number}
                      </a>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Verified Guides */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <Users className="w-4 h-4 text-primary" />
                  Verified Local Guides
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { name: "Muthaiah K.", region: "Coorg", specialty: "Coffee Estate Walks", rating: "4.9" },
                  { name: "Shanta B.", region: "Chikkamagaluru", specialty: "Forest Trails", rating: "4.8" },
                  { name: "Raju S.", region: "Hampi", specialty: "Heritage Sites", rating: "5.0" },
                ].map((guide) => (
                  <div key={guide.name} className="flex items-start gap-3 pb-3 border-b border-border last:border-0 last:pb-0">
                    <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary font-bold text-sm">
                      {guide.name[0]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-foreground text-sm">{guide.name}</p>
                      <p className="text-xs text-muted-foreground">{guide.region}</p>
                      <p className="text-xs text-muted-foreground">{guide.specialty}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="text-accent text-xs font-bold">{guide.rating}</span>
                      <span className="text-yellow-500 text-xs">★</span>
                    </div>
                  </div>
                ))}
                <Button variant="outline" size="sm" className="w-full" data-testid="button-all-guides">
                  View All Guides
                </Button>
              </CardContent>
            </Card>

            {/* Pre-departure Checklist */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary" />
                  Pre-Departure Checklist
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {[
                  "Offline map downloaded",
                  "Emergency contacts saved",
                  "Route shared with someone",
                  "Sufficient fuel/charge",
                  "First aid kit packed",
                  "Rain gear (if applicable)",
                  "Local currency",
                  "Identification documents",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="w-4 h-4 rounded border border-border flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
