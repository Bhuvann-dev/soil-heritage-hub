import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, ShoppingCart, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useAuth } from "@/hooks/use-auth";
import { useCart } from "@/hooks/use-cart";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/explore", label: "Explore" },
  { href: "/farmers", label: "Farmers" },
  { href: "/shop", label: "Shop" },
  { href: "/safe-travel", label: "Safe Travel" },
  { href: "/impact", label: "Impact" },
  { href: "/partner", label: "Partner" },
];

export function Navbar() {
  const [location] = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { user, isAuthenticated } = useAuth();
  const { itemCount } = useCart();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/95 backdrop-blur-md border-b border-border shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group" data-testid="link-logo">
            <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center">
              <Leaf className="w-4 h-4 text-primary-foreground" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-serif font-bold text-lg text-foreground">ISoul</span>
              <span className="text-[10px] text-muted-foreground tracking-widest uppercase">Karnataka</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors duration-200 ${
                  location === link.href
                    ? "text-accent"
                    : scrolled
                    ? "text-foreground hover:text-accent"
                    : "text-white/90 hover:text-white"
                }`}
                data-testid={`link-nav-${link.label.toLowerCase().replace(" ", "-")}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <Link href="/shop" className="relative" data-testid="link-cart">
              <Button variant="ghost" size="icon" className={scrolled ? "" : "text-white hover:text-white"}>
                <ShoppingCart className="w-5 h-5" />
                {itemCount > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-4 w-4 p-0 text-[10px] flex items-center justify-center bg-accent text-accent-foreground">
                    {itemCount}
                  </Badge>
                )}
              </Button>
            </Link>
            {isAuthenticated ? (
              <div className="flex items-center gap-2">
                {user?.profileImageUrl ? (
                  <img
                    src={user.profileImageUrl}
                    alt="Profile"
                    className="w-8 h-8 rounded-full object-cover"
                    data-testid="img-user-avatar"
                  />
                ) : null}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => window.location.href = "/api/logout"}
                  className={scrolled ? "" : "border-white/40 text-white bg-white/10"}
                  data-testid="button-logout"
                >
                  Sign Out
                </Button>
              </div>
            ) : (
              <Button
                size="sm"
                onClick={() => window.location.href = "/api/login"}
                className={scrolled ? "bg-primary text-primary-foreground" : "bg-white text-primary"}
                data-testid="button-login"
              >
                Sign In
              </Button>
            )}
          </div>

          {/* Mobile Menu */}
          <div className="flex lg:hidden items-center gap-2">
            <Link href="/shop" className="relative" data-testid="link-cart-mobile">
              <Button variant="ghost" size="icon" className={scrolled ? "" : "text-white"}>
                <ShoppingCart className="w-5 h-5" />
                {itemCount > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-4 w-4 p-0 text-[10px] flex items-center justify-center bg-accent">
                    {itemCount}
                  </Badge>
                )}
              </Button>
            </Link>
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className={scrolled ? "" : "text-white"}
                  data-testid="button-mobile-menu"
                >
                  <Menu className="w-5 h-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-72 bg-sidebar text-sidebar-foreground border-sidebar-border">
                <div className="flex items-center gap-2 mb-8 pt-2">
                  <div className="w-8 h-8 rounded-md bg-accent flex items-center justify-center">
                    <Leaf className="w-4 h-4 text-accent-foreground" />
                  </div>
                  <div>
                    <p className="font-serif font-bold text-lg">ISoul</p>
                    <p className="text-xs opacity-60 tracking-widest uppercase">Karnataka</p>
                  </div>
                </div>
                <nav className="flex flex-col gap-1">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                        location === link.href
                          ? "bg-sidebar-accent text-accent"
                          : "text-sidebar-foreground/80 hover:bg-sidebar-accent"
                      }`}
                      data-testid={`link-mobile-${link.label.toLowerCase().replace(" ", "-")}`}
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
                <div className="mt-8 pt-6 border-t border-sidebar-border">
                  {isAuthenticated ? (
                    <Button
                      variant="outline"
                      className="w-full border-sidebar-border text-sidebar-foreground"
                      onClick={() => window.location.href = "/api/logout"}
                      data-testid="button-mobile-logout"
                    >
                      Sign Out
                    </Button>
                  ) : (
                    <Button
                      className="w-full bg-accent text-accent-foreground"
                      onClick={() => window.location.href = "/api/login"}
                      data-testid="button-mobile-login"
                    >
                      Sign In
                    </Button>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
