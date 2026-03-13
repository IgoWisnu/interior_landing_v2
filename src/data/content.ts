export const siteData = {
    general: {
        companyName: "Aura Studio",
        phone: "+1 (555) 123-4567",
        whatsapp: "15551234567", // Used for the direct Whatsapp button
        email: "hello@aurastudio.design",
        address: "123 Design Avenue, Suite 400, New York, NY 10001",
        socials: {
            instagram: "https://instagram.com",
            facebook: "https://facebook.com",
            pinterest: "https://pinterest.com",
        },
    },
    home: {
        hero: {
            heading: "Elevating Spaces, Inspiring Lives.",
            subheading: "Award-winning interior design studio crafting timeless, modern earth-tone environments.",
            image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=2000",
        },
        aboutSummary: {
            title: "Who We Are",
            description: "At Aura Studio, we believe that your environment profoundly impacts your well-being. Our approach blends modern aesthetics with warm earth tones to create spaces that are both luxurious and deeply comforting. For over a decade, we have transformed residential and commercial properties into curated sanctuaries.",
            image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1000",
        },
        servicesSummary: {
            title: "What We Do",
            subtitle: "Tailored design solutions for every aspect of your life.",
        },
        clients: {
            title: "Our Clients",
            list: [
                { name: "The Grand Hotel", location: "New York" },
                { name: "Lumina Residences", location: "Miami" },
                { name: "Eco Retreat", location: "Bali" },
                { name: "Vertex Tech Offices", location: "San Francisco" },
            ],
        },
    },
    services: [
        {
            id: "residential",
            title: "Residential Design",
            description: "From concept to completion, we craft personalized homes that reflect your lifestyle. Our residential services cover full-scale renovations, luxury furnishings, and custom cabinetry design.",
            image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=1000",
        },
        {
            id: "commercial",
            title: "Commercial Spaces",
            description: "We design inspiring workspaces, boutique hotels, and retail environments that elevate your brand identity and enhance customer experience.",
            image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1000",
        },
        {
            id: "consultation",
            title: "Design Consultation",
            description: "Need expert advice but not ready for a full renovation? We offer one-on-one virtual or in-person consultations to help you select paint colors, layout furniture, or choose finishes.",
            image: "https://images.unsplash.com/photo-1542621334-a254cf47733d?auto=format&fit=crop&q=80&w=1000",
        },
    ],
    portfolio: {
        categories: ["All", "Residential", "Commercial", "Hospitality"],
        projects: [
            {
                id: "1",
                title: "Modern Minimalist Villa",
                category: "Residential",
                description: "A serene, earth-toned getaway utilizing natural light and raw textures.",
                image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1000",
                featured: true,
            },
            {
                id: "2",
                title: "Downtown Loft",
                category: "Residential",
                description: "Urban apartment transformed into a sleek, functional living space.",
                image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=1000",
                featured: true,
            },
            {
                id: "3",
                title: "Lumina Boutique Hotel",
                category: "Hospitality",
                description: "Luxurious guest rooms designed with deep woods and warm lighting.",
                image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&q=80&w=1000",
                featured: false,
            },
            {
                id: "4",
                title: "Vertex Tech Office",
                category: "Commercial",
                description: "An inspiring workspace that balances open-plan collaboration with quiet focus zones.",
                image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&q=80&w=1000",
                featured: true,
            },
            {
                id: "5",
                title: "Eco Retreat Lounge",
                category: "Hospitality",
                description: "Sustainable materials meet sophisticated design in this eco-friendly resort.",
                image: "https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?auto=format&fit=crop&q=80&w=1000",
                featured: false,
            },
        ],
    },
    about: {
        title: "About Us",
        mainText: "Founded in 2010, Aura Studio was born out of a passion for creating spaces that resonate with the human spirit. We believe that design is not just about aesthetics, but about improving the way we live and work.",
        vision: "To be the leading design studio recognized for sustainable, timeless, and emotionally resonant interiors.",
        image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1000",
    },
};
