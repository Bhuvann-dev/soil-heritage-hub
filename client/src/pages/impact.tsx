import { TrendingUp, Users, Route, MapPin, BookOpen, IndianRupee } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, LineChart, Line, PieChart, Pie, Cell } from "recharts";

const impactMetrics = [
  { icon: IndianRupee, value: "₹4.2 Cr", label: "Income Generated", sub: "Directly to rural communities", color: "text-accent" },
  { icon: Users, value: "2,400+", label: "Farmers Digitized", sub: "Active on the ISoul platform", color: "text-primary" },
  { icon: Route, value: "180+", label: "Routes Verified", sub: "GPS-mapped and approved", color: "text-accent" },
  { icon: MapPin, value: "240+", label: "Safety Points Mapped", sub: "Emergency coverage network", color: "text-primary" },
  { icon: BookOpen, value: "620+", label: "Cultural Stories Documented", sub: "Preserved for future generations", color: "text-accent" },
  { icon: TrendingUp, value: "8,700+", label: "Local Jobs Supported", sub: "Guides, artisans, service providers", color: "text-primary" },
];

const farmerGrowthData = [
  { month: "Jan", farmers: 1200 },
  { month: "Mar", farmers: 1500 },
  { month: "May", farmers: 1800 },
  { month: "Jul", farmers: 2100 },
  { month: "Sep", farmers: 2300 },
  { month: "Nov", farmers: 2400 },
];

const revenueData = [
  { month: "Q1 2025", revenue: 42 },
  { month: "Q2 2025", revenue: 68 },
  { month: "Q3 2025", revenue: 95 },
  { month: "Q4 2025", revenue: 130 },
  { month: "Q1 2026", revenue: 185 },
];

const regionData = [
  { name: "Coorg", value: 32 },
  { name: "Chikkamagaluru", value: 28 },
  { name: "Western Ghats", value: 22 },
  { name: "Hampi", value: 10 },
  { name: "Others", value: 8 },
];

const COLORS = ["#1F3D2B", "#A66E2E", "#5C3A21", "#A8B2A1", "#E8D8C3"];

const sdgGoals = [
  { num: "1", title: "No Poverty", desc: "Direct income generation for rural farmers" },
  { num: "2", title: "Zero Hunger", desc: "Supporting sustainable agriculture practices" },
  { num: "8", title: "Decent Work", desc: "Creating dignified rural employment" },
  { num: "11", title: "Sustainable Communities", desc: "Rural livelihood preservation" },
  { num: "15", title: "Life on Land", desc: "Biodiversity-friendly travel routes" },
  { num: "17", title: "Partnerships", desc: "Government, NGO, and tech collaboration" },
];

export default function Impact() {
  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
      <section className="relative h-72 flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=1400&q=80')" }}
        />
        <div className="absolute inset-0 bg-primary/75" />
        <div className="relative z-10 text-center text-white px-4">
          <Badge className="mb-3 bg-accent/90 text-accent-foreground border-none text-xs tracking-widest uppercase">
            Measuring What Matters
          </Badge>
          <h1 className="font-serif text-5xl font-bold mb-3">Our Impact</h1>
          <p className="text-white/75 text-lg max-w-xl mx-auto">
            Every number represents a life changed. Transparent reporting on our economic, cultural, and ecological impact.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        {/* Key Metrics */}
        <section>
          <div className="text-center mb-10">
            <Badge className="mb-3 bg-accent/10 text-accent border-accent/20 text-xs tracking-widest uppercase">
              As of March 2026
            </Badge>
            <h2 className="font-serif text-3xl font-bold text-foreground">Impact at a Glance</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {impactMetrics.map((metric) => (
              <Card key={metric.label} className="hover-elevate transition-all duration-200" data-testid={`metric-${metric.label.toLowerCase().replace(/\s+/g, "-")}`}>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <metric.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className={`font-serif text-3xl font-bold ${metric.color} mb-1`}>{metric.value}</p>
                      <p className="font-semibold text-foreground text-sm">{metric.label}</p>
                      <p className="text-muted-foreground text-xs mt-0.5">{metric.sub}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Charts */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Farmer Growth */}
          <Card>
            <CardHeader>
              <CardTitle className="font-serif text-xl">Farmers Onboarded Over Time</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={farmerGrowthData}>
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "6px" }}
                  />
                  <Line type="monotone" dataKey="farmers" stroke="#1F3D2B" strokeWidth={2} dot={{ fill: "#A66E2E" }} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Revenue Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="font-serif text-xl">Community Income (₹ Lakhs)</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={revenueData}>
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "6px" }}
                  />
                  <Bar dataKey="revenue" fill="#A66E2E" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Region Distribution */}
          <Card>
            <CardHeader>
              <CardTitle className="font-serif text-xl">Farmer Distribution by Region</CardTitle>
            </CardHeader>
            <CardContent className="flex items-center gap-6">
              <ResponsiveContainer width="50%" height={180}>
                <PieChart>
                  <Pie data={regionData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value">
                    {regionData.map((_, index) => (
                      <Cell key={index} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "6px" }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-2">
                {regionData.map((item, i) => (
                  <div key={item.name} className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-sm flex-shrink-0" style={{ background: COLORS[i % COLORS.length] }} />
                    <span className="text-sm text-muted-foreground">{item.name}</span>
                    <span className="text-sm font-medium text-foreground ml-auto">{item.value}%</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* SDG Alignment */}
          <Card>
            <CardHeader>
              <CardTitle className="font-serif text-xl">UN SDG Alignment</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                {sdgGoals.map((goal) => (
                  <div key={goal.num} className="flex items-start gap-2 p-2 rounded-md bg-muted/30">
                    <div className="w-8 h-8 rounded bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold flex-shrink-0">
                      {goal.num}
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-foreground">{goal.title}</p>
                      <p className="text-xs text-muted-foreground leading-tight mt-0.5">{goal.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Testimonial Banner */}
        <section className="bg-primary text-primary-foreground rounded-2xl p-12 text-center">
          <p className="font-serif text-2xl italic text-primary-foreground/90 max-w-3xl mx-auto leading-relaxed">
            "ISoul didn't just digitize our farm. It gave us dignity. Travelers from Bengaluru
            and Mumbai now know my name, my soil, and my story. That is worth more than any certification."
          </p>
          <div className="mt-6">
            <p className="font-semibold">Kavitha Shetty</p>
            <p className="text-primary-foreground/60 text-sm">Coffee Farmer, Chikkamagaluru · ISoul Partner since 2023</p>
          </div>
        </section>
      </div>
    </div>
  );
}
