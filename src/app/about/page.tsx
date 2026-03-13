import Image from "next/image";
import { siteData } from "@/data/content";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export default function About() {
    const { about } = siteData;

    return (
        <div className="flex flex-col">
            {/* Hero */}
            <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center">
                <div className="absolute inset-0 z-0">
                    <Image
                        src={about.image}
                        alt="About Aura Studio"
                        fill
                        className="object-cover object-bottom"
                        priority
                    />
                    <div className="absolute inset-0 bg-black/50" />
                </div>
                <AnimatedSection className="relative z-10 text-center text-white px-6">
                    <h1 className="text-5xl md:text-7xl font-heading mb-6 drop-shadow-md">
                        {about.title}
                    </h1>
                    <p className="text-xl md:text-2xl font-light drop-shadow-sm max-w-2xl mx-auto">
                        Design that touches the soul.
                    </p>
                </AnimatedSection>
            </section>

            {/* Story & Vision */}
            <section className="py-24 bg-background">
                <div className="container mx-auto px-6 md:px-12">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                        <AnimatedSection>
                            <h2 className="text-4xl font-heading mb-8 relative inline-block">
                                Our Story
                                <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-primary"></span>
                            </h2>
                            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                                {about.mainText}
                            </p>
                            <p className="text-muted-foreground text-lg leading-relaxed">
                                We draw inspiration from nature, architecture, and the beautiful complexities of everyday life. Our mission is to seamlessly blend aesthetics with functionality, creating spaces that feel perfectly at home, true to your spirit.
                            </p>
                        </AnimatedSection>

                        <AnimatedSection delay={0.2} className="bg-muted p-12 rounded-sm border-l-4 border-primary">
                            <h3 className="text-3xl font-heading mb-6 text-primary">Our Vision</h3>
                            <p className="text-lg leading-relaxed text-foreground italic font-body">
                                "{about.vision}"
                            </p>
                            <div className="mt-8 pt-8 border-t border-muted-foreground/20">
                                <h4 className="font-heading font-medium text-lg mb-4">Core Values</h4>
                                <ul className="space-y-2 text-muted-foreground">
                                    <li>• Empathy in Design</li>
                                    <li>• Refined Simplicity</li>
                                    <li>• Sustainable Sourcing</li>
                                    <li>• Uncompromising Quality</li>
                                </ul>
                            </div>
                        </AnimatedSection>
                    </div>
                </div>
            </section>
        </div>
    );
}
