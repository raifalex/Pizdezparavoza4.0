import Link from "next/link";
import {
  Zap,
  Target,
  BarChart3,
  Mail,
  Globe,
  Sparkles,
  ArrowRight,
  Check,
  Star,
  ChevronDown,
  Layout,
  MessageSquare,
  Search,
  ShoppingBag,
  FileText,
  MousePointer,
} from "lucide-react";
import { plans } from "@/lib/config";

const templateCategories = [
  { icon: Layout, name: "Landing Pages", count: 3 },
  { icon: Mail, name: "Emails", count: 3 },
  { icon: MessageSquare, name: "Social Media", count: 2 },
  { icon: Search, name: "Google & Facebook Ads", count: 2 },
  { icon: ShoppingBag, name: "E-commerce", count: 1 },
  { icon: FileText, name: "Blog & Content", count: 1 },
  { icon: Globe, name: "SEO", count: 1 },
  { icon: MousePointer, name: "CTA & Microcopy", count: 1 },
];

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Marketing Director, ScaleUp",
    content:
      "CopyForge replaced our $3,000/month freelance copywriter. The landing page copy it generates consistently outperforms what we were getting before. ROI was instant.",
    avatar: "SC",
    rating: 5,
  },
  {
    name: "Marcus Johnson",
    role: "Founder, ShipFast Agency",
    content:
      "I generate all my client ad copy through CopyForge now. What used to take 2 hours per client takes 5 minutes. My agency scaled from 5 to 20 clients without hiring.",
    avatar: "MJ",
    rating: 5,
  },
  {
    name: "Emily Rodriguez",
    role: "E-commerce Owner",
    content:
      "Our product descriptions went from boring spec sheets to copy that actually sells. Conversion rate jumped 34% in the first month. The $19/mo pays for itself 100x over.",
    avatar: "ER",
    rating: 5,
  },
  {
    name: "David Park",
    role: "SaaS Founder",
    content:
      "I used CopyForge to write all the copy for my SaaS launch. Landing page, email sequences, social posts, ads - everything. Launched in 3 days instead of 3 weeks.",
    avatar: "DP",
    rating: 5,
  },
  {
    name: "Lisa Thompson",
    role: "Content Manager, TechCorp",
    content:
      "The A/B variant feature is killer. We test 3 headline variants for every page now. Our average CTR improved 28% since we started using CopyForge.",
    avatar: "LT",
    rating: 5,
  },
  {
    name: "Alex Rivera",
    role: "Freelance Copywriter",
    content:
      "I was skeptical at first - I'm a professional copywriter. But CopyForge is now my first draft machine. It cuts my writing time in half and the frameworks are solid.",
    avatar: "AR",
    rating: 5,
  },
];

const faqs = [
  {
    q: "How is CopyForge different from ChatGPT?",
    a: "CopyForge is built specifically for marketing copy. Every template uses proven copywriting frameworks (AIDA, PAS, BAB) and is optimized for conversion - not just coherent text. You get structured, ready-to-use marketing copy, not a generic AI chat response.",
  },
  {
    q: "What counts as a 'generation'?",
    a: "One generation = one template completion. For example, generating a landing page hero section is one generation. Generating 3 Facebook ad variants is also one generation. Each template produces a complete, usable piece of copy.",
  },
  {
    q: "Can I cancel anytime?",
    a: "Yes, absolutely. Cancel anytime from your dashboard. No contracts, no cancellation fees. Your access continues until the end of your billing period.",
  },
  {
    q: "Do you offer refunds?",
    a: "Yes. If you're not satisfied within the first 7 days, we'll give you a full refund. No questions asked.",
  },
  {
    q: "Is the copy unique and SEO-friendly?",
    a: "Yes. Every generation produces original copy. Our SEO templates are specifically optimized for search engines with proper keyword placement, meta tag formatting, and content structure.",
  },
  {
    q: "Can I use the copy for client work?",
    a: "Absolutely. On the Pro and Agency plans, you have full commercial rights to all generated copy. Use it for yourself, your clients, or your agency.",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">CopyForge</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Features</a>
              <a href="#templates" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Templates</a>
              <a href="#pricing" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Pricing</a>
              <a href="#testimonials" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Reviews</a>
            </div>
            <div className="flex items-center gap-3">
              <Link href="/login" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                Log in
              </Link>
              <Link href="/signup" className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary text-primary-foreground px-4 py-2 text-sm font-medium shadow-lg shadow-primary/25 hover:bg-primary/90 transition-all hover:-translate-y-0.5">
                Start Free <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
        </div>

        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/50 px-4 py-1.5 text-sm mb-8 animate-fade-in">
            <div className="flex -space-x-1">
              {["SC", "MJ", "ER"].map((initials) => (
                <div key={initials} className="w-6 h-6 rounded-full bg-primary/20 border-2 border-background flex items-center justify-center text-[10px] font-bold text-primary">
                  {initials}
                </div>
              ))}
            </div>
            <span className="text-muted-foreground">
              Trusted by <strong className="text-foreground">2,400+</strong> marketers & founders
            </span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6 animate-slide-up">
            Stop writing copy.
            <br />
            <span className="gradient-text">Start converting.</span>
          </h1>

          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-slide-up">
            AI-powered marketing copy that uses proven frameworks to generate landing pages, emails, ads, and social posts that actually convert. In seconds, not hours.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 animate-slide-up">
            <Link href="/signup" className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary text-primary-foreground px-8 py-3.5 text-base font-semibold shadow-xl shadow-primary/30 hover:bg-primary/90 transition-all hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/40 animate-pulse-glow">
              Generate Your First Copy Free <ArrowRight className="w-5 h-5" />
            </Link>
            <a href="#demo" className="inline-flex items-center justify-center gap-2 rounded-lg border border-border px-8 py-3.5 text-base font-medium hover:bg-muted transition-all">
              See Examples <ChevronDown className="w-4 h-4" />
            </a>
          </div>

          <p className="text-sm text-muted-foreground">
            No credit card required &middot; 10 free generations &middot; Cancel anytime
          </p>

          {/* Demo Preview */}
          <div id="demo" className="mt-16 max-w-4xl mx-auto rounded-xl border border-border shadow-2xl overflow-hidden animate-slide-up">
            <div className="bg-muted/50 border-b border-border px-4 py-3 flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
              </div>
              <span className="text-xs text-muted-foreground ml-2">CopyForge - Landing Page Hero Generator</span>
            </div>
            <div className="bg-card p-6 sm:p-8">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="text-left space-y-4">
                  <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider">Your inputs</h3>
                  <div className="space-y-3">
                    <div className="rounded-lg border border-border p-3">
                      <div className="text-xs text-muted-foreground mb-1">Product</div>
                      <div className="text-sm">CopyForge - AI copywriting tool</div>
                    </div>
                    <div className="rounded-lg border border-border p-3">
                      <div className="text-xs text-muted-foreground mb-1">Target Audience</div>
                      <div className="text-sm">Marketers and SaaS founders</div>
                    </div>
                    <div className="rounded-lg border border-border p-3">
                      <div className="text-xs text-muted-foreground mb-1">Main Benefit</div>
                      <div className="text-sm">10x faster marketing copy that converts</div>
                    </div>
                  </div>
                </div>
                <div className="text-left space-y-4">
                  <h3 className="font-semibold text-sm uppercase tracking-wider flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-accent" />
                    <span className="gradient-text-gold">AI Output</span>
                  </h3>
                  <div className="rounded-lg border border-primary/30 bg-primary/5 p-4 space-y-3">
                    <div>
                      <div className="text-xs text-primary font-medium mb-1">Headline</div>
                      <div className="text-lg font-bold">Write Copy That Sells. In Seconds.</div>
                    </div>
                    <div>
                      <div className="text-xs text-primary font-medium mb-1">Subheadline</div>
                      <div className="text-sm text-muted-foreground">Stop staring at blank screens. CopyForge uses proven frameworks to generate high-converting marketing copy 10x faster than writing manually.</div>
                    </div>
                    <div>
                      <div className="text-xs text-primary font-medium mb-1">CTA</div>
                      <div className="inline-block bg-primary text-primary-foreground px-4 py-1.5 rounded text-sm font-medium">
                        Start Writing Free &rarr;
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Bar */}
      <section className="py-12 border-y border-border bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-sm text-muted-foreground mb-8">Used by marketing teams at companies of all sizes</p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4 opacity-50">
            {["TechStartup", "ScaleUp Co", "GrowthLab", "LaunchPad", "ConvertIQ", "AdScale"].map((company) => (
              <span key={company} className="text-lg font-bold tracking-tight text-muted-foreground">{company}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Copy that converts, powered by <span className="gradient-text">proven frameworks</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Not just AI-generated text. Every template is built on battle-tested copywriting frameworks used by the world&apos;s best marketers.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Target, title: "Conversion-Focused", description: "Every template uses AIDA, PAS, or BAB frameworks. Copy is structured for conversion, not just readability." },
              { icon: Zap, title: "10x Faster", description: "Generate complete landing pages, email sequences, and ad campaigns in seconds. Not hours. Not days." },
              { icon: BarChart3, title: "A/B Variants", description: "Get multiple headline and CTA variants for every generation. Test what works, kill what doesn't." },
              { icon: Sparkles, title: "Brand Voice", description: "Train the AI on your brand voice and tone. Every piece sounds like you wrote it, but 10x faster." },
              { icon: Globe, title: "SEO Optimized", description: "Built-in SEO templates for meta tags, descriptions, and content that ranks and drives organic traffic." },
              { icon: Mail, title: "20+ Templates", description: "Landing pages, emails, ads, social posts, product descriptions, blog outlines, CTAs, and more." },
            ].map((feature) => (
              <div key={feature.title} className="rounded-xl border border-border p-6 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 group">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Templates Section */}
      <section id="templates" className="py-24 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Templates for <span className="gradient-text">every channel</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From landing pages to email sequences to social posts. Generate professional copy for any marketing channel.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {templateCategories.map((cat) => (
              <div key={cat.name} className="rounded-xl border border-border bg-card p-5 text-center hover:border-primary/30 hover:shadow-md transition-all group">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-primary/20 transition-colors">
                  <cat.icon className="w-5 h-5 text-primary" />
                </div>
                <div className="font-medium text-sm">{cat.name}</div>
                <div className="text-xs text-muted-foreground mt-1">{cat.count} template{cat.count > 1 ? "s" : ""}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Three steps to <span className="gradient-text">perfect copy</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "1", title: "Choose Template", description: "Pick from 20+ templates: landing pages, emails, ads, social posts, product descriptions, and more." },
              { step: "2", title: "Add Your Details", description: "Fill in a few fields: your product, audience, and desired tone. Takes under 30 seconds." },
              { step: "3", title: "Get Converting Copy", description: "Instantly receive polished, conversion-optimized copy ready to use. Edit, export, and publish." },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-14 h-14 rounded-full bg-primary text-primary-foreground text-xl font-bold flex items-center justify-center mx-auto mb-4">{item.step}</div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Simple pricing. <span className="gradient-text">Massive ROI.</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              One copywriter costs $3,000-$5,000/month. CopyForge starts free. The math is simple.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {(Object.entries(plans) as [string, (typeof plans)[keyof typeof plans]][]).map(([key, plan]) => (
              <div key={key} className={`rounded-2xl border p-8 relative ${key === "pro" ? "border-primary shadow-xl shadow-primary/10 scale-105" : "border-border"}`}>
                {key === "pro" && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-xs font-semibold">Most Popular</div>
                )}
                <div className="text-center mb-6">
                  <h3 className="text-lg font-semibold mb-2">{plan.name}</h3>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-4xl font-bold">${plan.price}</span>
                    {plan.price > 0 && <span className="text-muted-foreground text-sm">/month</span>}
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">
                    {plan.generations === -1 ? "Unlimited generations" : `${plan.generations} generations/month`}
                  </p>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm">
                      <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/signup" className={`block w-full text-center py-3 rounded-lg font-medium transition-all ${key === "pro" ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25 hover:bg-primary/90 hover:-translate-y-0.5" : "border border-border hover:bg-muted"}`}>
                  {plan.price === 0 ? "Start Free" : "Get Started"}
                </Link>
              </div>
            ))}
          </div>
          <p className="text-center text-sm text-muted-foreground mt-8">
            All plans include a 7-day money-back guarantee. No questions asked.
          </p>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Loved by <span className="gradient-text">marketers worldwide</span>
            </h2>
            <p className="text-lg text-muted-foreground">Join 2,400+ marketers and founders using CopyForge</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="rounded-xl border border-border p-6 hover:shadow-md transition-shadow">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-sm leading-relaxed mb-4">&ldquo;{t.content}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-sm font-bold text-primary">{t.avatar}</div>
                  <div>
                    <div className="font-medium text-sm">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Frequently asked questions</h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <details key={faq.q} className="group rounded-xl border border-border bg-card overflow-hidden">
                <summary className="flex items-center justify-between p-5 cursor-pointer font-medium hover:bg-muted/50 transition-colors list-none">
                  {faq.q}
                  <ChevronDown className="w-5 h-5 text-muted-foreground transition-transform group-open:rotate-180" />
                </summary>
                <div className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed">{faq.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl" />
        </div>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Ready to write copy that <span className="gradient-text">actually converts?</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Join 2,400+ marketers generating high-converting copy in seconds. Start free, no credit card required.
          </p>
          <Link href="/signup" className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary text-primary-foreground px-8 py-4 text-lg font-semibold shadow-xl shadow-primary/30 hover:bg-primary/90 transition-all hover:-translate-y-1 hover:shadow-2xl animate-pulse-glow">
            Start Generating Free Copy <ArrowRight className="w-5 h-5" />
          </Link>
          <p className="text-sm text-muted-foreground mt-4">10 free generations &middot; No credit card required</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                  <Zap className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg font-bold">CopyForge</span>
              </div>
              <p className="text-sm text-muted-foreground">AI-powered marketing copy that converts. Built for marketers, founders, and agencies.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-3 text-sm">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#features" className="hover:text-foreground transition-colors">Features</a></li>
                <li><a href="#templates" className="hover:text-foreground transition-colors">Templates</a></li>
                <li><a href="#pricing" className="hover:text-foreground transition-colors">Pricing</a></li>
                <li><Link href="/dashboard" className="hover:text-foreground transition-colors">Dashboard</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3 text-sm">Resources</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Copywriting Guide</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">API Docs</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Changelog</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3 text-sm">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">About</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Terms of Service</a></li>
                <li><a href="mailto:support@copyforge.ai" className="hover:text-foreground transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} CopyForge. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
