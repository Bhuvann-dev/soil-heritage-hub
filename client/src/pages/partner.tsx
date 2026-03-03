import { useState } from "react";
import { Sprout, Wrench, CheckCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useForm } from "react-hook-form";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const farmerSchema = z.object({
  name: z.string().min(2, "Name is required"),
  region: z.string().min(2, "Region is required"),
  cropOrProduct: z.string().min(2, "Crop/Product is required"),
  contact: z.string().min(10, "Valid contact number required"),
  message: z.string().optional(),
});

const providerSchema = z.object({
  name: z.string().min(2, "Name is required"),
  serviceType: z.string().min(1, "Service type is required"),
  region: z.string().min(2, "Region is required"),
  contact: z.string().min(10, "Valid contact number required"),
  message: z.string().optional(),
});

const benefits = [
  "Direct market access without middlemen",
  "Digital profile with your story",
  "Training & capacity building",
  "Fair, transparent pricing",
  "Verified ISoul certification",
  "Access to responsible traveler network",
];

const serviceTypes = ["Local Guide", "Vehicle Mechanic", "Homestay Host", "Medical First Aid", "Translator", "Food & Catering", "Other"];

export default function Partner() {
  const [farmerSuccess, setFarmerSuccess] = useState(false);
  const [providerSuccess, setProviderSuccess] = useState(false);
  const { toast } = useToast();

  const farmerForm = useForm({ resolver: zodResolver(farmerSchema), defaultValues: { name: "", region: "", cropOrProduct: "", contact: "", message: "" } });
  const providerForm = useForm({ resolver: zodResolver(providerSchema), defaultValues: { name: "", serviceType: "", region: "", contact: "", message: "" } });

  const farmerMutation = useMutation({
    mutationFn: (data: any) => apiRequest("POST", "/api/partners", { ...data, type: "farmer" }),
    onSuccess: () => { setFarmerSuccess(true); farmerForm.reset(); },
    onError: () => toast({ title: "Submission Failed", description: "Please try again.", variant: "destructive" }),
  });

  const providerMutation = useMutation({
    mutationFn: (data: any) => apiRequest("POST", "/api/partners", { ...data, type: "service_provider" }),
    onSuccess: () => { setProviderSuccess(true); providerForm.reset(); },
    onError: () => toast({ title: "Submission Failed", description: "Please try again.", variant: "destructive" }),
  });

  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
      <section className="relative h-72 flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1400&q=80')" }}
        />
        <div className="absolute inset-0 bg-primary/70" />
        <div className="relative z-10 text-center text-white px-4">
          <Badge className="mb-3 bg-accent/90 text-accent-foreground border-none text-xs tracking-widest uppercase">
            Join the ISoul Network
          </Badge>
          <h1 className="font-serif text-5xl font-bold mb-3">Partner With ISoul</h1>
          <p className="text-white/75 text-lg max-w-xl mx-auto">
            Whether you grow, guide, or host — ISoul connects you to a network of conscious travelers and authentic market access.
          </p>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-12 bg-secondary/30">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl font-bold text-foreground mb-8">Why Partner with ISoul?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {benefits.map((b) => (
              <div key={b} className="flex items-center gap-3 bg-card rounded-md p-4 border border-card-border text-left">
                <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-sm text-foreground font-medium">{b}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Forms */}
      <section className="py-16">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <h2 className="font-serif text-3xl font-bold text-foreground mb-3">Register Your Interest</h2>
            <p className="text-muted-foreground">Fill in the form below and our team will contact you within 48 hours.</p>
          </div>

          <Tabs defaultValue="farmer" id="farmer">
            <TabsList className="grid grid-cols-2 w-full mb-8">
              <TabsTrigger value="farmer" data-testid="tab-farmer">
                <Sprout className="w-4 h-4 mr-2" />
                For Farmers
              </TabsTrigger>
              <TabsTrigger value="provider" data-testid="tab-provider">
                <Wrench className="w-4 h-4 mr-2" />
                For Service Providers
              </TabsTrigger>
            </TabsList>

            {/* Farmer Form */}
            <TabsContent value="farmer">
              {farmerSuccess ? (
                <Card className="text-center py-12">
                  <CardContent>
                    <CheckCircle className="w-16 h-16 text-primary mx-auto mb-4" />
                    <h3 className="font-serif text-2xl font-bold text-foreground mb-2">Application Received!</h3>
                    <p className="text-muted-foreground mb-6">Our rural partnership team will contact you within 48 hours to complete your onboarding.</p>
                    <Button onClick={() => setFarmerSuccess(false)} variant="outline">Submit Another</Button>
                  </CardContent>
                </Card>
              ) : (
                <Card>
                  <CardHeader>
                    <CardTitle className="font-serif text-xl">Farmer Registration</CardTitle>
                    <CardDescription>Join 2,400+ farmers already on the ISoul platform</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Form {...farmerForm}>
                      <form onSubmit={farmerForm.handleSubmit((d) => farmerMutation.mutate(d))} className="space-y-4">
                        <FormField control={farmerForm.control} name="name" render={({ field }) => (
                          <FormItem>
                            <FormLabel>Full Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Your name" {...field} data-testid="input-farmer-name" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />
                        <FormField control={farmerForm.control} name="region" render={({ field }) => (
                          <FormItem>
                            <FormLabel>Region / District</FormLabel>
                            <FormControl>
                              <Input placeholder="e.g. Coorg, Chikkamagaluru" {...field} data-testid="input-farmer-region" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />
                        <FormField control={farmerForm.control} name="cropOrProduct" render={({ field }) => (
                          <FormItem>
                            <FormLabel>Crop / Product</FormLabel>
                            <FormControl>
                              <Input placeholder="e.g. Arabica Coffee, Black Pepper" {...field} data-testid="input-farmer-crop" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />
                        <FormField control={farmerForm.control} name="contact" render={({ field }) => (
                          <FormItem>
                            <FormLabel>Contact Number</FormLabel>
                            <FormControl>
                              <Input placeholder="+91 98XXX XXXXX" {...field} data-testid="input-farmer-contact" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />
                        <FormField control={farmerForm.control} name="message" render={({ field }) => (
                          <FormItem>
                            <FormLabel>Tell us about your farm (optional)</FormLabel>
                            <FormControl>
                              <Textarea placeholder="Share your farming story, acreage, traditional practices..." {...field} data-testid="textarea-farmer-message" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />
                        <Button type="submit" className="w-full gap-2" disabled={farmerMutation.isPending} data-testid="button-submit-farmer">
                          {farmerMutation.isPending ? "Submitting..." : <>Register as Partner Farmer <ArrowRight className="w-4 h-4" /></>}
                        </Button>
                      </form>
                    </Form>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            {/* Provider Form */}
            <TabsContent value="provider" id="provider">
              {providerSuccess ? (
                <Card className="text-center py-12">
                  <CardContent>
                    <CheckCircle className="w-16 h-16 text-primary mx-auto mb-4" />
                    <h3 className="font-serif text-2xl font-bold text-foreground mb-2">Application Received!</h3>
                    <p className="text-muted-foreground mb-6">Our partnerships team will review your application and contact you within 48 hours.</p>
                    <Button onClick={() => setProviderSuccess(false)} variant="outline">Submit Another</Button>
                  </CardContent>
                </Card>
              ) : (
                <Card>
                  <CardHeader>
                    <CardTitle className="font-serif text-xl">Service Provider Registration</CardTitle>
                    <CardDescription>For guides, mechanics, homestays, and other local services</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Form {...providerForm}>
                      <form onSubmit={providerForm.handleSubmit((d) => providerMutation.mutate(d))} className="space-y-4">
                        <FormField control={providerForm.control} name="name" render={({ field }) => (
                          <FormItem>
                            <FormLabel>Full Name / Business Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Your name or business" {...field} data-testid="input-provider-name" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />
                        <FormField control={providerForm.control} name="serviceType" render={({ field }) => (
                          <FormItem>
                            <FormLabel>Service Type</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger data-testid="select-service-type">
                                  <SelectValue placeholder="Select your service" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {serviceTypes.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )} />
                        <FormField control={providerForm.control} name="region" render={({ field }) => (
                          <FormItem>
                            <FormLabel>Region / District</FormLabel>
                            <FormControl>
                              <Input placeholder="e.g. Coorg, Western Ghats" {...field} data-testid="input-provider-region" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />
                        <FormField control={providerForm.control} name="contact" render={({ field }) => (
                          <FormItem>
                            <FormLabel>Contact Number</FormLabel>
                            <FormControl>
                              <Input placeholder="+91 98XXX XXXXX" {...field} data-testid="input-provider-contact" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />
                        <FormField control={providerForm.control} name="message" render={({ field }) => (
                          <FormItem>
                            <FormLabel>About Your Service (optional)</FormLabel>
                            <FormControl>
                              <Textarea placeholder="Describe your service, experience, area of operation..." {...field} data-testid="textarea-provider-message" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />
                        <Button type="submit" className="w-full gap-2" disabled={providerMutation.isPending} data-testid="button-submit-provider">
                          {providerMutation.isPending ? "Submitting..." : <>Register as Service Provider <ArrowRight className="w-4 h-4" /></>}
                        </Button>
                      </form>
                    </Form>
                  </CardContent>
                </Card>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </div>
  );
}
