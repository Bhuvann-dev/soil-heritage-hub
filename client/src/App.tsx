import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CartProvider } from "@/contexts/cart-context";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import Explore from "@/pages/explore";
import RegionDetail from "@/pages/region-detail";
import Farmers from "@/pages/farmers";
import Shop from "@/pages/shop";
import SafeTravel from "@/pages/safe-travel";
import Partner from "@/pages/partner";
import Impact from "@/pages/impact";
import Checkout from "@/pages/checkout";
import { PrivacyPolicy, TermsOfUse, ResponsibleTravelPolicy, SustainabilityCommitment } from "@/pages/legal";

const noLayoutPaths: string[] = [];

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={() => <Layout><Home /></Layout>} />
      <Route path="/explore" component={() => <Layout><Explore /></Layout>} />
      <Route path="/explore/:slug" component={() => <Layout><RegionDetail /></Layout>} />
      <Route path="/farmers" component={() => <Layout><Farmers /></Layout>} />
      <Route path="/shop" component={() => <Layout><Shop /></Layout>} />
      <Route path="/checkout" component={() => <Layout><Checkout /></Layout>} />
      <Route path="/safe-travel" component={() => <Layout><SafeTravel /></Layout>} />
      <Route path="/partner" component={() => <Layout><Partner /></Layout>} />
      <Route path="/impact" component={() => <Layout><Impact /></Layout>} />
      <Route path="/privacy" component={() => <Layout><PrivacyPolicy /></Layout>} />
      <Route path="/terms" component={() => <Layout><TermsOfUse /></Layout>} />
      <Route path="/responsible-travel" component={() => <Layout><ResponsibleTravelPolicy /></Layout>} />
      <Route path="/sustainability" component={() => <Layout><SustainabilityCommitment /></Layout>} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <CartProvider>
          <Toaster />
          <Router />
        </CartProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
