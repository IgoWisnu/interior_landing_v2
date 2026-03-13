import Image from "next/image";
import Link from "next/link";
import { siteData } from "@/data/content";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { ArrowRight } from "lucide-react";

export default function Home() {
  const { home } = siteData;

  return (
    <div className="flex flex-col">
      {/* 1. Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={home.hero.image}
            alt="Hero Interior Design"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        <AnimatedSection className="relative z-10 text-center text-white px-6 max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-heading mb-6 leading-tight drop-shadow-md">
            {home.hero.heading}
          </h1>
          <p className="text-lg md:text-2xl font-light drop-shadow-sm max-w-2xl mx-auto">
            {home.hero.subheading}
          </p>
        </AnimatedSection>
      </section>

      {/* 2. About Summary (2/3 image, 1/3 explanation on right) */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            {/* 2/3 Image */}
            <AnimatedSection className="w-full lg:w-2/3 h-[500px] relative">
              <Image
                src={home.aboutSummary.image}
                alt="About us interior"
                fill
                className="object-cover rounded-sm shadow-xl"
              />
            </AnimatedSection>
            {/* 1/3 Text */}
            <AnimatedSection className="w-full lg:w-1/3" delay={0.2}>
              <h2 className="text-4xl font-heading mb-6 text-foreground">
                {home.aboutSummary.title}
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                {home.aboutSummary.description}
              </p>
              <Link
                href="/about"
                className="inline-flex items-center text-primary font-medium hover:text-accent transition-colors"
              >
                Discover Our Story <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* 3. Top Projects */}
      <section className="py-24 bg-muted text-foreground">
        <div className="container mx-auto px-6 md:px-12">
          <AnimatedSection className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-heading mb-4">Featured Projects</h2>
              <p className="text-muted-foreground max-w-xl">
                A curated selection of our finest work, showcasing our dedication to modern, earth-tone aesthetics.
              </p>
            </div>
            <Link
              href="/portfolio"
              className="hidden md:inline-flex items-center px-6 py-3 border border-primary text-primary hover:bg-primary hover:text-white transition-all rounded-sm"
            >
              Show More
            </Link>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {siteData.portfolio.projects
              .filter((p) => p.featured)
              .slice(0, 3)
              .map((project, index) => (
                <AnimatedSection key={project.id} delay={index * 0.1}>
                  <Link href="/portfolio" className="group block relative h-[400px] overflow-hidden rounded-sm">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                      <h3 className="text-white text-xl font-heading">{project.title}</h3>
                      <p className="text-white/80 text-sm mt-2">{project.category}</p>
                    </div>
                  </Link>
                </AnimatedSection>
              ))}
          </div>

          <div className="mt-8 text-center md:hidden">
            <Link
              href="/portfolio"
              className="inline-flex items-center px-6 py-3 border border-primary text-primary hover:bg-primary hover:text-white transition-all rounded-sm"
            >
              Show More
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Services Summary */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 md:px-12 text-center">
          <AnimatedSection className="max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl font-heading mb-4">{home.servicesSummary.title}</h2>
            <p className="text-muted-foreground">{home.servicesSummary.subtitle}</p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {siteData.services.slice(0, 3).map((service, index) => (
              <AnimatedSection key={service.id} delay={index * 0.1} className="text-left group cursor-pointer">
                <div className="relative h-64 mb-6 overflow-hidden rounded-sm">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <h3 className="text-2xl font-heading mb-3">{service.title}</h3>
                <p className="text-muted-foreground line-clamp-3 mb-4">{service.description}</p>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection>
            <Link
              href="/services"
              className="inline-flex items-center px-8 py-4 bg-primary text-primary-foreground hover:bg-accent hover:shadow-lg transition-all rounded-sm font-medium tracking-wide"
            >
              Explore Our Services
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* 5. Clients Section */}
      <section className="py-24 bg-secondary text-secondary-foreground border-y border-muted">
        <div className="container mx-auto px-6 md:px-12">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl font-heading mb-4">{home.clients.title}</h2>
            <p className="text-secondary-foreground/70 max-w-xl mx-auto">
              Trusted by renowned brands and individuals across the globe.
            </p>
          </AnimatedSection>

          <div className="flex flex-wrap justify-center gap-8 md:gap-16">
            {home.clients.list.map((client, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div className="text-center">
                  <h4 className="text-xl font-medium font-heading">{client.name}</h4>
                  <p className="text-sm opacity-70 mt-1">{client.location}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Free Consultation CTA */}
      <section className="py-32 bg-[url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center bg-fixed relative">
        <div className="absolute inset-0 bg-black/60" />
        <AnimatedSection className="container mx-auto px-6 md:px-12 relative z-10 text-center text-white">
          <h2 className="text-4xl md:text-6xl font-heading mb-6">Ready to Transform Your Space?</h2>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10">
            Schedule a free consultation with our design experts and take the first step towards realizing your vision.
          </p>
          <a
            href={`https://wa.me/${siteData.general.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-8 py-4 bg-white text-black hover:bg-muted transition-colors rounded-sm font-medium tracking-wide text-lg shadow-2xl"
          >
            Get Free Consultation
          </a>
        </AnimatedSection>
      </section>
    </div>
  );
}
