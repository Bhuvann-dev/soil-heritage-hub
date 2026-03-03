import { Link } from "wouter";
import { Leaf, MapPin, Mail, Phone } from "lucide-react";
import { Separator } from "@/components/ui/separator";

const footerLinks = {
  explore: [
    { href: "/explore", label: "Explore Regions" },
    { href: "/farmers", label: "Farmer Stories" },
    { href: "/safe-travel", label: "Safe Travel" },
    { href: "/impact", label: "Our Impact" },
  ],
  connect: [
    { href: "/shop", label: "Shop Products" },
    { href: "/partner", label: "Partner With Us" },
    { href: "/partner#farmer", label: "Register as Farmer" },
    { href: "/partner#provider", label: "Register as Provider" },
  ],
  legal: [
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms of Use" },
    { href: "/responsible-travel", label: "Responsible Travel" },
    { href: "/sustainability", label: "Sustainability Commitment" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-md bg-accent flex items-center justify-center">
                <Leaf className="w-5 h-5 text-accent-foreground" />
              </div>
              <div>
                <p className="font-serif font-bold text-xl">ISoul</p>
                <p className="text-xs opacity-60 tracking-widest uppercase">Soul of the Soil</p>
              </div>
            </div>
            <p className="text-sm opacity-75 leading-relaxed max-w-xs mb-6">
              A technology-driven sustainable rural exploration platform connecting
              travelers with Karnataka's rich cultural heritage, local producers,
              and verified routes.
            </p>
            <div className="flex flex-col gap-2 text-sm opacity-70">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 flex-shrink-0" />
                <span>Bengaluru, Karnataka, India</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span>contact@isoul.in</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <span>+91 80 1234 5678</span>
              </div>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h4 className="font-serif font-semibold text-base mb-4 opacity-90">Explore</h4>
            <ul className="flex flex-col gap-2">
              {footerLinks.explore.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm opacity-65 hover:opacity-100 transition-opacity"
                    data-testid={`link-footer-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="font-serif font-semibold text-base mb-4 opacity-90">Connect</h4>
            <ul className="flex flex-col gap-2">
              {footerLinks.connect.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm opacity-65 hover:opacity-100 transition-opacity"
                    data-testid={`link-footer-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-serif font-semibold text-base mb-4 opacity-90">Legal</h4>
            <ul className="flex flex-col gap-2">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm opacity-65 hover:opacity-100 transition-opacity"
                    data-testid={`link-footer-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="my-8 bg-primary-foreground/10" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm opacity-55">
          <p>&copy; {new Date().getFullYear()} ISoul. All rights reserved.</p>
          <div className="flex items-center gap-1">
            <span>Supported by Karnataka Tourism</span>
            <span className="mx-2">·</span>
            <span>Ministry of Rural Development</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
