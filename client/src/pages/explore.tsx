import { Link } from "wouter";
import { MapPin, Calendar, Mountain, ArrowRight, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import type { Region } from "@shared/schema";

const fallbackRegions = [
  {
    id: "1", name: "Coorg", slug: "coorg",
    description: "Karnataka's Scotland — misty coffee estates, cascading waterfalls, and warrior heritage.",
    bestSeason: "Oct – Mar", terrain: "Hilly, Coffee Estates",
    imageUrl: "https://images.unsplash.com/photo-1600001944646-4c36bac13e47?w=800&q=80",
    culturalSignificance: "Home of the Kodava warrior community",
  },
  {
    id: "2", name: "Chikkamagaluru", slug: "chikkamagaluru",
    description: "Where Karnataka's finest coffee is grown amidst the towering Mullayanagiri peaks and ancient temples.",
    bestSeason: "Sep – Feb", terrain: "Mountain Ranges",
    imageUrl: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&q=80",
    culturalSignificance: "Ancient Jain and Hindu temple circuits",
  },
  {
    id: "3", name: "Western Ghats Belt", slug: "western-ghats",
    description: "A UNESCO World Heritage biodiversity hotspot with pristine forests and indigenous farming communities.",
    bestSeason: "Nov – Apr", terrain: "Dense Forest, Rivers",
    imageUrl: "https://images.unsplash.com/photo-1528495612343-9ca9f4a4de28?w=800&q=80",
    culturalSignificance: "Tribal heritage and biodiversity conservation",
  },
  {
    id: "4", name: "Hampi", slug: "hampi",
    description: "Ancient Vijayanagara Empire ruins set amidst dramatic boulder landscapes and banana plantations.",
    bestSeason: "Oct – Mar", terrain: "Rocky, Historic Ruins",
    imageUrl: "https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?w=800&q=80",
    culturalSignificance: "UNESCO World Heritage Site, 15th century empire capital",
  },
  {
    id: "5", name: "Sakleshpur", slug: "sakleshpur",
    description: "A serene hill station nestled in the Western Ghats, famous for tea and coffee plantations.",
    bestSeason: "Oct – May", terrain: "Hill Station, Plantations",
    imageUrl: "https://images.unsplash.com/photo-1586348943529-beaae6c28db9?w=800&q=80",
    culturalSignificance: "British-era railway heritage and tribal culture",
  },
  {
    id: "6", name: "Bidar", slug: "bidar",
    description: "Medieval fort city known for the distinctive Bidriware craft and Bahamani dynasty legacy.",
    bestSeason: "Oct – Feb", terrain: "Plateau, Historic Forts",
    imageUrl: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&q=80",
    culturalSignificance: "Bidriware craft tradition, 15th century Islamic architecture",
  },
];

export default function Explore() {
  const [search, setSearch] = useState("");
  const { data: regions, isLoading } = useQuery<Region[]>({ queryKey: ["/api/regions"] });

  const displayRegions = (regions && regions.length > 0 ? regions : fallbackRegions);
  const filtered = displayRegions.filter((r) =>
    r.name.toLowerCase().includes(search.toLowerCase()) ||
    r.description?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
      <section className="relative h-72 flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1561632669-7f55f7975606?w=1400&q=80')" }}
        />
        <div className="absolute inset-0 bg-primary/70" />
        <div className="relative z-10 text-center text-white px-4">
          <Badge className="mb-3 bg-accent/90 text-accent-foreground border-none text-xs tracking-widest uppercase">
            Verified Destinations
          </Badge>
          <h1 className="font-serif text-5xl font-bold mb-3">Explore Karnataka</h1>
          <p className="text-white/75 text-lg max-w-xl mx-auto">
            Discover culturally rich, GPS-verified rural regions — each with unique heritage and responsible travel guidelines.
          </p>
        </div>
      </section>

      {/* Search */}
      <section className="py-10 bg-card border-b border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search regions, terrain, or cultural features..."
              className="pl-10"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              data-testid="input-search-regions"
            />
          </div>
        </div>
      </section>

      {/* Regions Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8 flex-wrap gap-2">
            <h2 className="font-serif text-2xl font-semibold text-foreground">
              {filtered.length} Region{filtered.length !== 1 ? "s" : ""} Found
            </h2>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <Skeleton key={i} className="h-80 rounded-lg" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((region: any) => (
                <Link href={`/explore/${region.slug}`} key={region.id}>
                  <div
                    className="group bg-card border border-card-border rounded-lg overflow-hidden hover-elevate transition-all duration-300 cursor-pointer"
                    data-testid={`card-region-${region.slug}`}
                  >
                    <div className="relative h-52 overflow-hidden">
                      <img
                        src={region.imageUrl}
                        alt={region.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    </div>
                    <div className="p-5">
                      <h3 className="font-serif text-xl font-semibold text-foreground mb-2">{region.name}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2 mb-4">
                        {region.description}
                      </p>
                      <div className="flex flex-wrap gap-3 mb-4 text-xs text-muted-foreground">
                        {region.bestSeason && (
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {region.bestSeason}
                          </span>
                        )}
                        {region.terrain && (
                          <span className="flex items-center gap-1">
                            <Mountain className="w-3 h-3" />
                            {region.terrain}
                          </span>
                        )}
                        {region.culturalSignificance && (
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {region.culturalSignificance.substring(0, 30)}...
                          </span>
                        )}
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full gap-2"
                        data-testid={`button-explore-${region.slug}`}
                      >
                        Explore Region
                        <ArrowRight className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {!isLoading && filtered.length === 0 && (
            <div className="text-center py-20">
              <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground text-lg">No regions found matching your search.</p>
              <Button variant="outline" className="mt-4" onClick={() => setSearch("")}>
                Clear Search
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Responsible Travel Note */}
      <section className="py-12 bg-secondary/30">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h3 className="font-serif text-2xl font-semibold text-foreground mb-3">Travel with Purpose</h3>
          <p className="text-muted-foreground leading-relaxed">
            Every region listed on ISoul has been verified for responsible access. We partner with local
            communities to ensure tourism serves as a force for preservation, not disruption.
          </p>
          <Link href="/responsible-travel">
            <Button variant="outline" className="mt-6 gap-2" data-testid="button-responsible-travel">
              Read Our Responsible Travel Policy
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
