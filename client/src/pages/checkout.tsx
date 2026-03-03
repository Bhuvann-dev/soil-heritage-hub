import { useState } from "react";
import { Link } from "wouter";
import { ArrowLeft, ShoppingCart, CreditCard, CheckCircle, Truck, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useCart } from "@/hooks/use-cart";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

const indianStates = [
  "Andhra Pradesh", "Karnataka", "Kerala", "Tamil Nadu", "Telangana",
  "Maharashtra", "Goa", "Delhi", "West Bengal", "Rajasthan", "Gujarat",
  "Madhya Pradesh", "Uttar Pradesh", "Other"
];

export default function Checkout() {
  const { items, total, clearCart } = useCart();
  const { toast } = useToast();
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [form, setForm] = useState({
    fullName: "", email: "", phone: "",
    address: "", city: "", state: "", pincode: "",
    paymentMethod: "razorpay",
  });

  const orderMutation = useMutation({
    mutationFn: () =>
      apiRequest("POST", "/api/orders", {
        items,
        total: total.toFixed(2),
        shippingAddress: { fullName: form.fullName, email: form.email, phone: form.phone, address: form.address, city: form.city, state: form.state, pincode: form.pincode },
      }),
    onSuccess: () => {
      setOrderSuccess(true);
      clearCart();
    },
    onError: () => toast({ title: "Order Failed", description: "Please try again.", variant: "destructive" }),
  });

  const handleChange = (field: string, value: string) => setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName || !form.email || !form.address || !form.city || !form.state || !form.pincode) {
      toast({ title: "Incomplete Form", description: "Please fill all required fields.", variant: "destructive" });
      return;
    }
    orderMutation.mutate();
  };

  if (orderSuccess) {
    return (
      <div className="min-h-screen pt-16 flex items-center justify-center">
        <div className="text-center max-w-md px-4">
          <CheckCircle className="w-20 h-20 text-primary mx-auto mb-6" />
          <h1 className="font-serif text-3xl font-bold text-foreground mb-3">Order Placed!</h1>
          <p className="text-muted-foreground mb-2">Thank you for supporting Karnataka's rural farmers.</p>
          <p className="text-muted-foreground text-sm mb-8">
            Your order confirmation has been sent to {form.email}. Estimated delivery: 5–7 working days.
          </p>
          <div className="flex gap-3 justify-center flex-wrap">
            <Link href="/shop">
              <Button data-testid="button-continue-shopping">Continue Shopping</Button>
            </Link>
            <Link href="/">
              <Button variant="outline">Go to Home</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen pt-16 flex items-center justify-center">
        <div className="text-center">
          <ShoppingCart className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h2 className="font-serif text-2xl font-bold mb-2">Your cart is empty</h2>
          <p className="text-muted-foreground mb-6">Add some authentic Karnataka products to continue.</p>
          <Link href="/shop">
            <Button data-testid="button-go-to-shop">Browse Shop</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center gap-3 mb-8">
          <Link href="/shop">
            <Button variant="outline" size="sm" className="gap-2" data-testid="button-back-shop">
              <ArrowLeft className="w-3 h-3" />
              Back to Shop
            </Button>
          </Link>
          <h1 className="font-serif text-3xl font-bold text-foreground">Checkout</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Shipping Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Shipping */}
              <Card>
                <CardHeader>
                  <CardTitle className="font-serif text-xl flex items-center gap-2">
                    <Truck className="w-5 h-5 text-primary" />
                    Shipping Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="fullName">Full Name *</Label>
                      <Input id="fullName" value={form.fullName} onChange={(e) => handleChange("fullName", e.target.value)} placeholder="Your full name" required data-testid="input-full-name" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input id="email" type="email" value={form.email} onChange={(e) => handleChange("email", e.target.value)} placeholder="your@email.com" required data-testid="input-email" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" value={form.phone} onChange={(e) => handleChange("phone", e.target.value)} placeholder="+91 98XXX XXXXX" data-testid="input-phone" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="address">Delivery Address *</Label>
                    <Input id="address" value={form.address} onChange={(e) => handleChange("address", e.target.value)} placeholder="Street, area, locality" required data-testid="input-address" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="city">City *</Label>
                      <Input id="city" value={form.city} onChange={(e) => handleChange("city", e.target.value)} placeholder="City" required data-testid="input-city" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="state">State *</Label>
                      <Select onValueChange={(v) => handleChange("state", v)}>
                        <SelectTrigger data-testid="select-state">
                          <SelectValue placeholder="State" />
                        </SelectTrigger>
                        <SelectContent>
                          {indianStates.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="pincode">PIN Code *</Label>
                      <Input id="pincode" value={form.pincode} onChange={(e) => handleChange("pincode", e.target.value)} placeholder="560001" required data-testid="input-pincode" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Payment */}
              <Card>
                <CardHeader>
                  <CardTitle className="font-serif text-xl flex items-center gap-2">
                    <CreditCard className="w-5 h-5 text-primary" />
                    Payment Method
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { id: "razorpay", label: "Razorpay (UPI, Cards, Netbanking)", recommended: true },
                      { id: "cod", label: "Cash on Delivery" },
                    ].map((method) => (
                      <label key={method.id} className={`flex items-center gap-3 p-4 rounded-md border cursor-pointer transition-colors ${form.paymentMethod === method.id ? "border-primary bg-primary/5" : "border-border"}`}>
                        <input
                          type="radio"
                          name="payment"
                          value={method.id}
                          checked={form.paymentMethod === method.id}
                          onChange={() => handleChange("paymentMethod", method.id)}
                          className="text-primary"
                          data-testid={`radio-payment-${method.id}`}
                        />
                        <span className="text-sm font-medium text-foreground">{method.label}</span>
                        {method.recommended && <Badge className="bg-accent/10 text-accent border-accent/20 text-xs ml-auto">Recommended</Badge>}
                      </label>
                    ))}
                    <p className="text-xs text-muted-foreground flex items-center gap-1 mt-2">
                      <Shield className="w-3 h-3" />
                      Payments are secured by industry-standard SSL encryption
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Button type="submit" size="lg" className="w-full gap-2" disabled={orderMutation.isPending} data-testid="button-place-order">
                <CreditCard className="w-4 h-4" />
                {orderMutation.isPending ? "Placing Order..." : `Place Order · ₹${total.toFixed(2)}`}
              </Button>
            </form>
          </div>

          {/* Order Summary */}
          <div>
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="font-serif text-xl">Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  {items.map((item) => (
                    <div key={item.id} className="flex items-start gap-3" data-testid={`checkout-item-${item.id}`}>
                      {item.imageUrl && (
                        <img src={item.imageUrl} alt={item.name} className="w-12 h-12 rounded object-cover flex-shrink-0" />
                      )}
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground line-clamp-1">{item.name}</p>
                        <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                      </div>
                      <p className="text-sm font-semibold text-accent">₹{(item.price * item.quantity).toFixed(0)}</p>
                    </div>
                  ))}
                </div>
                <Separator />
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>₹{total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="text-primary">Free</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Taxes (GST 5%)</span>
                    <span>₹{(total * 0.05).toFixed(2)}</span>
                  </div>
                </div>
                <Separator />
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span className="text-accent">₹{(total * 1.05).toFixed(2)}</span>
                </div>
                <div className="pt-2 space-y-2 text-xs text-muted-foreground">
                  <p className="flex items-center gap-1"><CheckCircle className="w-3 h-3 text-primary" /> Direct from verified farms</p>
                  <p className="flex items-center gap-1"><CheckCircle className="w-3 h-3 text-primary" /> Free shipping on all orders</p>
                  <p className="flex items-center gap-1"><CheckCircle className="w-3 h-3 text-primary" /> 7-day easy returns</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
