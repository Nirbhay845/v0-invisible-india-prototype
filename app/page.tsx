import { Button } from "@/components/ui/button"
import { Navigation } from "@/components/navigation"
import Link from "next/link"
import { ArrowRight, Brain, Zap, ShieldCheck, Globe } from "lucide-react"
import Image from "next/image"

export default function Home() {
  return (
    <div className="relative flex flex-col min-h-screen selection:bg-primary/30 bg-black">
      <Navigation />

      <main className="flex-1">
        {/* HERO SECTION - Immersive & High-Contrast */}
        <section className="relative min-h-[85vh] flex flex-col items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <Image
              src="/high-tech-smart-city-india-cyberpunk-night-skyline.jpg"
              alt="Smart City Background"
              fill
              className="object-cover opacity-30" // Removed pulsing animation to prevent flashing
              priority
            />
            <div className="absolute inset-0 bg-linear-to-b from-black via-black/40 to-black" />
          </div>

          <div className="container relative z-10 mx-auto px-4 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-medium mb-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              AI-Powered Civic Infrastructure
            </div>

            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 text-gradient max-w-4xl mx-auto leading-[1.1] animate-in fade-in slide-in-from-bottom-6 duration-1000">
              The Intelligence Engine for <br />
              <span className="text-primary italic">Invisible India</span>
            </h1>

            <p className="text-lg md:text-xl text-white/60 mb-10 max-w-xl mx-auto leading-relaxed text-pretty animate-in fade-in slide-in-from-bottom-8 duration-1000">
              Building the world's most advanced platform for proactive governance. We identify problems before they
              become complaints.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild className="rounded-full px-8 font-semibold group h-12 animate-glow-pulse">
                <Link href="/report">
                  Deploy Intelligence
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="rounded-full px-8 font-semibold h-12 border-white/10 hover:bg-white/5 bg-transparent text-white"
              >
                <Link href="/dashboard">Explore Network</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* LOGO WALL - Authority Section */}
        <section className="py-12 border-y border-white/5 bg-black/20">
          <div className="container mx-auto px-4">
            <p className="text-center text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-10">
              Trusted by Premier Municipal Corporations
            </p>
            <div className="flex flex-wrap justify-center gap-12 md:gap-24 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
              {["BENGALURU", "MUMBAI", "HYDERABAD", "DELHI", "PUNE"].map((city) => (
                <span
                  key={city}
                  className="text-2xl font-black tracking-tighter hover:text-primary transition-colors cursor-default"
                >
                  {city}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* FEATURE GRID - Small Box Format with Hover Effects */}
        <section className="py-24 border-t border-white/5 relative bg-black">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  title: "Neural Detection Engine",
                  desc: "Advanced CNNs trained on 10M+ Indian infrastructure datasets.",
                  icon: Brain,
                  color: "primary",
                },
                {
                  title: "Blockchain Verification",
                  desc: "Immutable reporting ensuring 100% transparency.",
                  icon: ShieldCheck,
                  color: "secondary",
                },
                {
                  title: "Edge Priority Scoring",
                  desc: "Dynamic municipal resource routing via real-time impact.",
                  icon: Zap,
                  color: "accent",
                },
              ].map((feature, i) => (
                <div
                  key={i}
                  className="group relative p-8 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] hover-lift hover:border-primary/40 transition-fluid"
                >
                  <div
                    className={`h-10 w-10 rounded-lg bg-${feature.color}/10 flex items-center justify-center mb-6 border border-${feature.color}/20 group-hover:scale-110 transition-fluid`}
                  >
                    <feature.icon className={`h-5 w-5 text-${feature.color} transition-fluid group-hover:rotate-12`} />
                  </div>
                  <h4 className="text-lg font-bold mb-2 text-white">{feature.title}</h4>
                  <p className="text-sm text-white/50 leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* STATS GRID - Vercel Style Impact */}
        <section className="py-24 relative overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-4 border border-white/5 rounded-[2rem] overflow-hidden bg-black/40 backdrop-blur-sm">
              <div className="p-12 border-b md:border-b-0 md:border-r border-white/5 flex flex-col justify-center">
                <span className="text-5xl font-bold mb-2 text-primary tracking-tighter">92%</span>
                <span className="text-muted-foreground font-medium uppercase text-xs tracking-widest">
                  Prediction Accuracy
                </span>
              </div>
              <div className="p-12 border-b md:border-b-0 md:border-r border-white/5 flex flex-col justify-center">
                <span className="text-5xl font-bold mb-2 text-primary tracking-tighter">40min</span>
                <span className="text-muted-foreground font-medium uppercase text-xs tracking-widest">
                  Avg. Response Time
                </span>
              </div>
              <div className="p-12 border-b md:border-b-0 md:border-r border-white/5 flex flex-col justify-center">
                <span className="text-5xl font-bold mb-2 text-primary tracking-tighter">1.2M</span>
                <span className="text-muted-foreground font-medium uppercase text-xs tracking-widest">
                  Assets Monitored
                </span>
              </div>
              <div className="p-12 flex flex-col justify-center">
                <span className="text-5xl font-bold mb-2 text-primary tracking-tighter">30%</span>
                <span className="text-muted-foreground font-medium uppercase text-xs tracking-widest">
                  Cost Savings/Year
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURE SECTION - High Tech Reveal */}
        <section className="py-32 bg-black/10">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-20 items-center">
              <div className="space-y-10">
                <div className="space-y-4">
                  <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
                    Machine Vision for <br />
                    <span className="text-primary italic">Autonomous Cities</span>
                  </h2>
                  <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
                    Our proprietary AI models process millions of data points across the urban landscape, detecting
                    structural degradation and utility leaks with surgical precision.
                  </p>
                </div>

                <div className="grid gap-8">
                  <div className="flex gap-6 group">
                    <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 border border-primary/20 transition-all group-hover:glow">
                      <Brain className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold mb-1">Neural Detection Engine</h4>
                      <p className="text-muted-foreground">
                        Advanced convolutional neural networks trained on 10M+ Indian infrastructure datasets.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-6 group">
                    <div className="h-12 w-12 rounded-xl bg-secondary/10 flex items-center justify-center shrink-0 border border-secondary/20 transition-all group-hover:bg-secondary/20">
                      <ShieldCheck className="h-6 w-6 text-secondary" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold mb-1">Blockchain Verification</h4>
                      <p className="text-muted-foreground">
                        Every report and fix is immutable, ensuring 100% transparency between government and citizens.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-6 group">
                    <div className="h-12 w-12 rounded-xl bg-accent/10 flex items-center justify-center shrink-0 border border-accent/20 transition-all group-hover:bg-accent/20">
                      <Zap className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold mb-1">Edge Priority Scoring</h4>
                      <p className="text-muted-foreground">
                        Dynamic rerouting of municipal resources based on real-time impact assessments.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative">
                <div className="absolute -inset-1 bg-linear-to-r from-primary to-secondary rounded-[2.5rem] blur opacity-20" />
                <div className="relative rounded-[2.5rem] overflow-hidden border border-white/10 glass shadow-2xl">
                  <Image
                    src="/high-tech-dashboard-ui-ai-mapping-india-city.jpg"
                    alt="AI Interface Preview"
                    width={800}
                    height={800}
                    className="object-cover w-full h-[600px]"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black via-transparent to-transparent" />
                  <div className="absolute bottom-10 left-10 right-10 p-8 glass rounded-2xl">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm font-mono text-primary uppercase tracking-widest">LIVE_ANALYSIS</span>
                      <div className="flex gap-2">
                        <div className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
                        <span className="text-[10px] text-white/50">SECURE_FEED_01</span>
                      </div>
                    </div>
                    <p className="text-white text-lg font-medium leading-tight mb-2">
                      Structural anomaly detected at 28.6139° N, 77.2090° E.
                    </p>
                    <p className="text-white/40 text-sm">Severity: Critical | Priority: 9.8/10 | Est. Fix Time: 4h</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA SECTION - Full Width Reveal */}
        <section className="py-40 relative bg-black">
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-3xl mx-auto text-center space-y-10">
              <h2 className="text-5xl md:text-7xl font-bold tracking-tight text-white leading-tight">
                Ready to upgrade your city's nervous system?
              </h2>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="rounded-full px-12 text-xl h-16 shadow-2xl shadow-primary/20">
                  Request a Demo
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  asChild
                  className="rounded-full px-12 text-xl h-16 border-white/10 hover:bg-white/5 bg-transparent text-white group relative overflow-hidden"
                >
                  <Link href="/dashboard">
                    <span className="relative z-10">Contact Sales</span>
                    <div className="absolute inset-0 w-full h-full bg-linear-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:animate-shine-fluid" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="py-20 border-t border-white/5 bg-black/40">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <Globe className="h-8 w-8 text-primary" />
                <span className="text-2xl font-bold tracking-tighter">Invisible India</span>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed">
                The global benchmark for AI-driven municipal infrastructure management. Designed for the next billion.
              </p>
            </div>

            {[
              { title: "Platform", links: ["Neural Engine", "City Dashboard", "Civic App", "Government Portal"] },
              { title: "Intelligence", links: ["Data Safety", "Security", "Compliance", "AI Ethics"] },
              { title: "Company", links: ["About Us", "Impact", "Careers", "Contact"] },
            ].map((col) => (
              <div key={col.title} className="space-y-6">
                <h4 className="text-sm font-bold uppercase tracking-widest text-white">{col.title}</h4>
                <ul className="space-y-4">
                  {col.links.map((link) => (
                    <li key={link}>
                      <Link href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                        {link}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-white/5 gap-8">
            <p className="text-muted-foreground text-xs font-medium">
              © 2026 Invisible India Technologies. All rights reserved.
            </p>
            <div className="flex gap-8 text-xs font-medium text-muted-foreground uppercase tracking-widest">
              <Link href="#" className="hover:text-white transition-colors">
                Privacy
              </Link>
              <Link href="#" className="hover:text-white transition-colors">
                Terms
              </Link>
              <Link href="#" className="hover:text-white transition-colors">
                Security
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
