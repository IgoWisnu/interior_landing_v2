"use client";

import { useState } from "react";
import Image from "next/image";
import { siteData } from "@/data/content";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { motion, AnimatePresence } from "framer-motion";

export default function Portfolio() {
    const { portfolio } = siteData;
    const [activeCategory, setActiveCategory] = useState("All");

    const filteredProjects =
        activeCategory === "All"
            ? portfolio.projects
            : portfolio.projects.filter((p) => p.category === activeCategory);

    return (
        <div className="py-24 bg-background min-h-screen">
            <div className="container mx-auto px-6 md:px-12">
                <AnimatedSection className="text-center mb-16">
                    <h1 className="text-5xl md:text-6xl font-heading mb-6">Our Portfolio</h1>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Explore a curated selection of our finest residential, commercial, and hospitality spaces. Witness the transformation of concept into reality.
                    </p>
                </AnimatedSection>

                {/* Filters */}
                <AnimatedSection className="flex flex-wrap justify-center gap-4 mb-16">
                    {portfolio.categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            className={`px-6 py-2 rounded-full text-sm tracking-wider uppercase transition-all duration-300 border ${activeCategory === category
                                    ? "bg-primary text-primary-foreground border-primary"
                                    : "bg-transparent text-foreground border-muted-foreground/30 hover:border-primary"
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </AnimatedSection>

                {/* Grid: Bento/Masonry style using CSS columns/Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[300px]">
                    <AnimatePresence mode="popLayout">
                        {filteredProjects.map((project, index) => {
                            // Creating a varied grid layout
                            const isLarge = index === 0 || index % 5 === 0;

                            return (
                                <motion.div
                                    layout
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ duration: 0.4 }}
                                    key={project.id}
                                    className={`group relative overflow-hidden rounded-md cursor-pointer ${isLarge ? "md:col-span-2 md:row-span-2" : "col-span-1 row-span-1"
                                        }`}
                                >
                                    <Image
                                        src={project.image}
                                        alt={project.title}
                                        fill
                                        className="object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110"
                                    />
                                    {/* Hover Overlay */}
                                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-center items-center text-center p-6">
                                        <motion.div
                                            initial={{ y: 20, opacity: 0 }}
                                            whileInView={{ y: 0, opacity: 1 }}
                                            transition={{ duration: 0.3 }}
                                            className="translate-y-4 group-hover:translate-y-0 transition-all duration-500"
                                        >
                                            <h3 className="text-white text-2xl md:text-3xl font-heading mb-3 drop-shadow-lg">
                                                {project.title}
                                            </h3>
                                            <p className="text-white/90 text-sm md:text-base font-light max-w-sm drop-shadow-md">
                                                {project.description}
                                            </p>
                                            <span className="inline-block mt-4 text-xs font-bold tracking-widest text-primary uppercase bg-white/10 px-3 py-1 rounded-full">
                                                {project.category}
                                            </span>
                                        </motion.div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}
