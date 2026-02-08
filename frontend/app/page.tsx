import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import Solution from "@/components/Solution";
import Features from "@/components/Features";
import DataQualityVisual from "@/components/DataQualityVisual";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-primary">
      <Navbar />
      <Hero />
      <Problem />
      <Solution />
      <DataQualityVisual />
      <Features />

      {/* Pricing Preview Section */}
      <section id="pricing" className="py-24 bg-card/30 backdrop-blur-sm">
        <div className="container mx-auto px-6 text-center">
          <Badge variant="outline" className="mb-4 border-primary/20 text-primary bg-primary/5">Pricing Plans</Badge>
          <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">Simple, Transparent Pricing.</h2>
          <p className="text-xl text-muted-foreground mb-16 max-w-2xl mx-auto">
            Choose the plan that's right for your data scale.
          </p>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              { name: "Starter", price: "$0", desc: "For solo developers and small projects.", features: ["Up to 1M rows/mo", "Basic Drift Detection", "Email Support"] },
              { name: "Pro", price: "$499", desc: "For growing teams and serious AI products.", features: ["Up to 100M rows/mo", "Real-time Alerts", "Automated Cleaning", "Priority Support"], popular: true },
              { name: "Enterprise", price: "Custom", desc: "For large-scale data and custom needs.", features: ["Unlimited rows", "Self-hosted option", "Dedicated TAM", "SLA Guarantee"] },
            ].map((plan, i) => (
              <Card key={i} className={`relative border-border/50 bg-background/50 hover:bg-background/80 transition-all shadow-xl hover:shadow-primary/5 group ${plan.popular ? 'border-primary shadow-primary/10' : ''}`}>
                {plan.popular && <Badge className="absolute top-0 right-0 bg-primary text-white rounded-none rounded-bl-xl uppercase text-[10px] px-4 font-bold tracking-widest">Most Popular</Badge>}
                <CardHeader className="text-left">
                  <CardTitle className="text-xl font-bold">{plan.name}</CardTitle>
                  <CardDescription className="text-sm">{plan.desc}</CardDescription>
                </CardHeader>
                <CardContent className="text-left">
                  <div className="mb-6">
                    <span className="text-4xl font-extrabold">{plan.price}</span>
                    <span className="text-muted-foreground text-sm font-medium ml-1">/mo</span>
                  </div>
                  <ul className="space-y-4 text-sm text-muted-foreground">
                    {plan.features.map((f, j) => (
                      <li key={j} className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-primary shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button variant={plan.popular ? "default" : "outline"} className="w-full h-11 text-base font-bold rounded-xl">
                    Get Started
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-32 relative overflow-hidden bg-background">
        <div className="absolute inset-0 bg-primary/5 -z-10" />
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-6xl font-extrabold mb-8 tracking-tighter">Ready to Scale Safely?</h2>
          <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
            Join 500+ AI teams ensuring their data quality with GenGraph.
          </p>
          <Button size="lg" className="h-16 px-10 rounded-2xl font-bold text-xl hover:scale-105 active:scale-95 transition-all shadow-2xl shadow-primary/30">
            Get Early Access Now
          </Button>
        </div>
      </section>

      <Footer />
    </main>
  );
}
