import { useState } from "react";
import { ShoppingCart, Search, Filter, Plus, Minus, Trash2, X, MapPin, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import { useQuery } from "@tanstack/react-query";
import { useCart } from "@/hooks/use-cart";
import { useToast } from "@/hooks/use-toast";
import type { Product } from "@shared/schema";
import { Link } from "wouter";

const categories = ["All", "Coffee", "Spices", "Tea", "Handmade Goods"];

const fallbackProducts = [
  {
    id: "1", name: "Coorg Arabica Single Estate", category: "Coffee",
    originRegion: "Coorg", harvestSeason: "Nov–Jan", soilType: "Red Laterite",
    price: "680", description: "A smooth, full-bodied arabica with notes of dark chocolate, orange peel, and jasmine. Shade-grown at 1,200m.",
    imageUrl: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=600&q=80", inStock: true,
  },
  {
    id: "2", name: "Malnad Wild Honey", category: "Handmade Goods",
    originRegion: "Western Ghats Belt", harvestSeason: "Feb–Mar", soilType: "Forest Floor",
    price: "420", description: "Raw, unfiltered wildflower honey harvested by Soliga community members from natural forest hives. Rich and aromatic.",
    imageUrl: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=600&q=80", inStock: true,
  },
  {
    id: "3", name: "Chikkamagaluru Robusta", category: "Coffee",
    originRegion: "Chikkamagaluru", harvestSeason: "Dec–Feb", soilType: "Loamy Highland Soil",
    price: "520", description: "Bold and earthy robusta from the shadow of Mullayanagiri. Wet-processed using century-old wooden pulpers.",
    imageUrl: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=600&q=80", inStock: true,
  },
  {
    id: "4", name: "Karnataka Spice Blend (Malnad Masala)", category: "Spices",
    originRegion: "Sakleshpur", harvestSeason: "Year-round", soilType: "Alluvial Red Clay",
    price: "295", description: "A traditional 11-spice Malnad masala blend hand-ground on granite stones. Perfect for curries, rice, and meats.",
    imageUrl: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600&q=80", inStock: true,
  },
  {
    id: "5", name: "Nilgiri Green Tea", category: "Tea",
    originRegion: "Western Ghats Belt", harvestSeason: "Mar–May", soilType: "Sandy Loam",
    price: "380", description: "First-flush green tea with a delicate muscatel character. Grown organically at 1,600m in cloud-kissed gardens.",
    imageUrl: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&q=80", inStock: true,
  },
  {
    id: "6", name: "Black Pepper Malabar", category: "Spices",
    originRegion: "Western Ghats Belt", harvestSeason: "Dec–Jan", soilType: "Forest Clay",
    price: "340", description: "Sun-dried Malabar black pepper with deep heat and floral notes. Grown by Basavanna Gowda's family for 4 generations.",
    imageUrl: "https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=600&q=80", inStock: true,
  },
  {
    id: "7", name: "Coorg Orange Marmalade", category: "Handmade Goods",
    originRegion: "Coorg", harvestSeason: "Jan–Feb", soilType: "Red Laterite",
    price: "260", description: "Traditional Kodava orange marmalade made from Coorg oranges. No artificial preservatives. 150g glass jar.",
    imageUrl: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=600&q=80", inStock: true,
  },
  {
    id: "8", name: "Vanilla from Ghats", category: "Spices",
    originRegion: "Western Ghats Belt", harvestSeason: "May–Jun", soilType: "Humus-Rich Forest Soil",
    price: "890", description: "Hand-pollinated vanilla pods from the Western Ghats. Intensely aromatic with floral and creamy notes. 5-pod pack.",
    imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80", inStock: true,
  },
];

function CartSheet() {
  const { items, total, removeItem, updateQuantity, clearCart } = useCart();

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button size="sm" className="gap-2 relative" data-testid="button-open-cart">
          <ShoppingCart className="w-4 h-4" />
          Cart ({items.reduce((s, i) => s + i.quantity, 0)})
        </Button>
      </SheetTrigger>
      <SheetContent className="w-96 flex flex-col">
        <SheetHeader>
          <SheetTitle className="font-serif text-xl">Your Cart</SheetTitle>
        </SheetHeader>
        {items.length === 0 ? (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <ShoppingCart className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
              <p className="text-muted-foreground">Your cart is empty</p>
            </div>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto space-y-3 py-4">
              {items.map((item) => (
                <div key={item.id} className="flex items-start gap-3 p-3 rounded-md bg-muted/30" data-testid={`cart-item-${item.id}`}>
                  {item.imageUrl && (
                    <img src={item.imageUrl} alt={item.name} className="w-14 h-14 rounded object-cover flex-shrink-0" />
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm text-foreground line-clamp-1">{item.name}</p>
                    <p className="text-xs text-muted-foreground">{item.originRegion}</p>
                    <p className="text-sm font-semibold text-accent mt-1">₹{item.price}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <Button size="icon" variant="outline" className="h-7 w-7" onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                      <Minus className="w-3 h-3" />
                    </Button>
                    <span className="w-6 text-center text-sm">{item.quantity}</span>
                    <Button size="icon" variant="outline" className="h-7 w-7" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                      <Plus className="w-3 h-3" />
                    </Button>
                    <Button size="icon" variant="ghost" className="h-7 w-7 text-destructive" onClick={() => removeItem(item.id)}>
                      <Trash2 className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t border-border pt-4 space-y-3">
              <div className="flex justify-between text-sm font-medium">
                <span>Subtotal</span>
                <span className="text-accent font-bold">₹{total.toFixed(2)}</span>
              </div>
              <Link href="/checkout">
                <Button className="w-full gap-2" data-testid="button-checkout">
                  Proceed to Checkout
                </Button>
              </Link>
              <Button variant="ghost" size="sm" className="w-full text-muted-foreground" onClick={clearCart}>
                Clear Cart
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}

export default function Shop() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const { data: products, isLoading } = useQuery<Product[]>({ queryKey: ["/api/products"] });
  const { addItem, itemCount } = useCart();
  const { toast } = useToast();

  const displayProducts = (products && products.length > 0 ? products : fallbackProducts) as any[];

  const filtered = displayProducts.filter((p) => {
    const matchCat = category === "All" || p.category === category;
    const matchSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.originRegion?.toLowerCase().includes(search.toLowerCase()) ||
      p.category?.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const handleAddToCart = (product: any) => {
    addItem({
      id: product.id,
      name: product.name,
      price: parseFloat(product.price),
      imageUrl: product.imageUrl,
      originRegion: product.originRegion,
    });
    toast({
      title: "Added to Cart",
      description: `${product.name} has been added to your cart.`,
    });
  };

  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
      <section className="relative h-72 flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1400&q=80')" }}
        />
        <div className="absolute inset-0 bg-primary/70" />
        <div className="relative z-10 text-center text-white px-4">
          <Badge className="mb-3 bg-accent/90 text-accent-foreground border-none text-xs tracking-widest uppercase">
            Farm-to-Table Authenticity
          </Badge>
          <h1 className="font-serif text-5xl font-bold mb-3">Authentic Karnataka</h1>
          <p className="text-white/75 text-lg max-w-xl mx-auto">
            Direct from verified farms. Coffee, spices, teas, and handmade goods — each carrying the story of the soil.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="py-6 bg-card border-b border-border sticky top-16 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-48">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search products..."
                className="pl-9"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                data-testid="input-search-products"
              />
            </div>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="w-44" data-testid="select-category">
                <Filter className="w-3 h-3 mr-1" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {categories.map((c) => (
                  <SelectItem key={c} value={c}>{c}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <CartSheet />
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 mb-6 text-sm text-muted-foreground">
            <span>{filtered.length} product{filtered.length !== 1 ? "s" : ""}</span>
            {category !== "All" && (
              <Badge className="bg-accent/10 text-accent border-accent/20 gap-1">
                {category}
                <button onClick={() => setCategory("All")}>
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            )}
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[...Array(8)].map((_, i) => <Skeleton key={i} className="h-80 rounded-lg" />)}
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-20">
              <ShoppingCart className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground text-lg">No products found.</p>
              <Button variant="outline" className="mt-4" onClick={() => { setSearch(""); setCategory("All"); }}>
                Clear Filters
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {filtered.map((product: any) => (
                <Card
                  key={product.id}
                  className="overflow-hidden hover-elevate transition-all duration-300"
                  data-testid={`card-product-${product.id}`}
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                    <Badge className="absolute top-2 left-2 bg-secondary/90 text-secondary-foreground border-none text-xs">
                      {product.category}
                    </Badge>
                    {!product.inStock && (
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                        <Badge className="bg-destructive text-destructive-foreground">Out of Stock</Badge>
                      </div>
                    )}
                  </div>
                  <CardContent className="p-4 space-y-2">
                    <h3 className="font-serif font-semibold text-foreground text-sm leading-tight">{product.name}</h3>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <MapPin className="w-3 h-3" />
                      <span>{product.originRegion}</span>
                    </div>
                    {product.harvestSeason && (
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Leaf className="w-3 h-3" />
                        <span>Harvest: {product.harvestSeason}</span>
                      </div>
                    )}
                    {product.soilType && (
                      <p className="text-xs text-muted-foreground">Soil: {product.soilType}</p>
                    )}
                    <Separator />
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-accent text-lg">₹{product.price}</span>
                      <Button
                        size="sm"
                        disabled={!product.inStock}
                        onClick={() => handleAddToCart(product)}
                        data-testid={`button-add-to-cart-${product.id}`}
                      >
                        Add to Cart
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
