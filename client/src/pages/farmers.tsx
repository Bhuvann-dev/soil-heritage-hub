import { Link } from "wouter";
import { MapPin, Sprout, ArrowRight, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useQuery } from "@tanstack/react-query";
import type { Farmer } from "@shared/schema";

const fallbackFarmers = [
  {
    id: "1", name: "Rajan Nambiar", region: "Coorg",
    productGrown: "Arabica Coffee & Cardamom",
    traditionalPractices: "Third-generation shade-grown coffee farmer using traditional Kodava composting methods. Intercropping coffee with pepper, cardamom, and orange trees for natural pest management.",
    testimonial: "ISoul connected my family's estate to travelers who truly appreciate our heritage. Now my children want to continue farming — that is the greatest gift.",
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
  },
  {
    id: "2", name: "Kavitha Shetty", region: "Chikkamagaluru",
    productGrown: "Single-Origin Robusta Coffee",
    traditionalPractices: "Malnad-style wet processing with natural fermentation. Uses traditional wooden pulpers inherited from her grandfather. Practices rain-fed farming with zero synthetic inputs.",
    testimonial: "Before ISoul, my coffee traveled through 8 middlemen before reaching a cup. Now travelers come to my estate and understand its true value. My income tripled.",
    imageUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
  },
  {
    id: "3", name: "Basavanna Gowda", region: "Western Ghats Belt",
    productGrown: "Black Pepper & Vanilla",
    traditionalPractices: "Indigenous Soliga community farmer practicing forest-friendly harvesting. Collects wild honey and medicinal plants using knowledge passed down 20 generations.",
    testimonial: "Our forest knowledge was being lost. ISoul helped document our practices and gave us dignity as custodians of the Ghats. Young people now want to learn.",
    imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
  },
  {
    id: "4", name: "Meenakshi Reddy", region: "Hampi",
    productGrown: "Jowar, Bajra & Organic Rice",
    traditionalPractices: "Practices Pancha-Bhoota farming aligned with five elements philosophy. Uses bullock-drawn plowing for soil health. Maintains seed banks of 40+ heritage grain varieties.",
    testimonial: "Tourists who visit Hampi's ruins also visit my fields now. They learn that this land has been feeding people for 600 years. This is living history.",
    imageUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
  },
  {
    id: "5", name: "Suresh Kodagu", region: "Coorg",
    productGrown: "Coorg Orange & Honey",
    traditionalPractices: "Apiarist and fruit farmer maintaining traditional Kodava orange orchards alongside indigenous bee colonies. Produces wild forest honey from natural hives in estate trees.",
    testimonial: "My great-grandfather planted these orange trees. ISoul buyers pay fair price and know exactly where their orange marmalade comes from. That honesty matters.",
    imageUrl: "https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?w=400&q=80",
  },
  {
    id: "6", name: "Lakshmi Devadiga", region: "Sakleshpur",
    productGrown: "Areca Nut & Spice Mix",
    traditionalPractices: "Produces traditional Karnataka spice blends using heirloom spice varieties. Hand-grinds masala using granite stone grinders. Expert in Malnad-style traditional cooking and fermentation.",
    testimonial: "ISoul gave my grandmother's spice recipes a global audience. Orders come from Bengaluru, Hyderabad, and even Singapore. She would be so proud.",
    imageUrl: "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=400&q=80",
  },
];

export default function Farmers() {
  const { data: farmers, isLoading } = useQuery<Farmer[]>({ queryKey: ["/api/farmers"] });
  const displayFarmers = (farmers && farmers.length > 0 ? farmers : fallbackFarmers) as any[];

  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
      <section className="relative h-72 flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1400&q=80')" }}
        />
        <div className="absolute inset-0 bg-primary/70" />
        <div className="relative z-10 text-center text-white px-4">
          <Badge className="mb-3 bg-accent/90 text-accent-foreground border-none text-xs tracking-widest uppercase">
            Real Faces. Real Soil.
          </Badge>
          <h1 className="font-serif text-5xl font-bold mb-3">Farmer Stories</h1>
          <p className="text-white/75 text-lg max-w-2xl mx-auto">
            Behind every harvest is a lifetime of knowledge. Meet the people who tend Karnataka's land with wisdom and care.
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="py-12 bg-secondary/30">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <p className="text-muted-foreground text-lg leading-relaxed">
            ISoul has onboarded over 2,400 farmers, artisans, and forest-community members across Karnataka.
            Each story represents a living tradition — farming methods, crop varieties, and ecological
            knowledge that has been refined over generations.
          </p>
        </div>
      </section>

      {/* Farmer Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => <Skeleton key={i} className="h-96 rounded-lg" />)}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayFarmers.map((farmer) => (
                <Card
                  key={farmer.id}
                  className="overflow-hidden hover-elevate transition-all duration-300"
                  data-testid={`card-farmer-${farmer.id}`}
                >
                  <div className="relative">
                    <img
                      src={farmer.imageUrl}
                      alt={farmer.name}
                      className="w-full h-52 object-cover object-top"
                    />
                    <div className="absolute top-3 left-3">
                      <Badge className="bg-primary/90 text-primary-foreground border-none text-xs">
                        <MapPin className="w-3 h-3 mr-1" />
                        {farmer.region}
                      </Badge>
                    </div>
                  </div>
                  <CardContent className="p-5 space-y-3">
                    <div>
                      <h3 className="font-serif text-xl font-semibold text-foreground">{farmer.name}</h3>
                      <div className="flex items-center gap-1 mt-1">
                        <Sprout className="w-3 h-3 text-accent" />
                        <span className="text-sm text-accent font-medium">{farmer.productGrown}</span>
                      </div>
                    </div>

                    <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                      {farmer.traditionalPractices}
                    </p>

                    {farmer.testimonial && (
                      <div className="bg-secondary/40 rounded-md p-3 border-l-2 border-accent">
                        <Quote className="w-3 h-3 text-accent mb-1" />
                        <p className="text-sm text-foreground italic leading-relaxed line-clamp-3">
                          {farmer.testimonial}
                        </p>
                      </div>
                    )}

                    <Link href="/shop">
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full gap-2 mt-2"
                        data-testid={`button-farmer-products-${farmer.id}`}
                      >
                        View Products from this Farmer
                        <ArrowRight className="w-3 h-3" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Partnership CTA */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl font-bold mb-4">Are You a Farmer?</h2>
          <p className="text-primary-foreground/75 text-lg mb-8 max-w-xl mx-auto">
            Join thousands of Karnataka farmers who have digitized their story and unlocked
            direct market access through ISoul.
          </p>
          <Link href="/partner#farmer">
            <Button className="bg-accent text-accent-foreground px-8 gap-2" data-testid="button-farmer-cta">
              Register as a Partner Farmer
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
