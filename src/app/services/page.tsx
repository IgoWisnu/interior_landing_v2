import Image from "next/image";
import Link from "next/link";
import { siteData } from "@/data/content";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export default function Services() {
    return (
        <div className="flex flex-col">
            {/* Header */}
            <section className="bg-secondary text-secondary-foreground py-24 md:py-32">
                <div className="container mx-auto px-6 md:px-12 text-center">
                    <AnimatedSection>
                        <h1 className="text-5xl md:text-6xl font-heading mb-6">Our Services</h1>
                        <p className="text-lg text-secondary-foreground/80 max-w-2xl mx-auto">
                            We offer comprehensive interior design services tailored to your unique lifestyle, brand, and vision.
                        </p>
                    </AnimatedSection>
                </div>
            </section>

            {/* Services List */}
            <section className="py-24 bg-background">
                <div className="container mx-auto px-6 md:px-12 space-y-24 md:space-y-32">
                    {siteData.services.map((service, index) => {
                        const isEven = index % 2 === 0;
                        return (
                            <div
                                key={service.id}
                                className={`flex flex-col lg:flex-row gap-12 items-center ${isEven ? "" : "lg:flex-row-reverse"
                                    }`}
                            >
                                <AnimatedSection className="w-full lg:w-1/2 relative h-[400px] md:h-[500px]">
                                    <Image
                                        src={service.image}
                                        alt={service.title}
                                        fill
                                        className="object-cover rounded-sm shadow-xl"
                                    />
                                </AnimatedSection>
                                <AnimatedSection className="w-full lg:w-1/2" delay={0.2}>
                                    <h2 className="text-3xl md:text-4xl font-heading mb-6 text-foreground">
                                        {service.title}
                                    </h2>
                                    <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                                        {service.description}
                                    </p>
                                    <ul className="space-y-3 text-muted-foreground/90">
                                        <li className="flex items-center">
                                            <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                                            Concept Development
                                        </li>
                                        <li className="flex items-center">
                                            <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                                            Space Planning & Layout
                                        </li>
                                        <li className="flex items-center">
                                            <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                                            Material & Finish Selection
                                        </li>
                                    </ul>
                                </AnimatedSection>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* Consultation CTA */}
            <section className="py-24 bg-muted text-center border-t border-muted-foreground/10">
                <AnimatedSection className="container mx-auto px-6 md:px-12">
                    <h2 className="text-3xl md:text-5xl font-heading mb-6">Let&apos;s Build Something Beautiful</h2>
                    <p className="text-muted-foreground max-w-xl mx-auto mb-10 text-lg">
                        Ready to start your design journey? Explore what&apos;s possible with a free initial styling session.
                    </p>
                    <a
                        href={`https://wa.me/${siteData.general.whatsapp}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center px-8 py-4 bg-primary text-primary-foreground hover:bg-accent hover:shadow-lg transition-all rounded-sm font-medium tracking-wide text-lg"
                    >
                        Free Consultation Now
                    </a>
                </AnimatedSection>
            </section>
        </div>
    );
}
