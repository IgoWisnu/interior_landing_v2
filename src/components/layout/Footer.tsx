import Link from "next/link";
import { siteData } from "@/data/content";

export function Footer() {
    return (
        <footer className="bg-[#1A1A1A] text-[#E5E5E5] pt-16 pb-8">
            <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-12">
                <div className="col-span-1 md:col-span-1">
                    <Link href="/" className="text-2xl font-heading font-medium tracking-wide mb-6 block">
                        {siteData.general.companyName}
                    </Link>
                    <p className="text-[#A1A1A1] text-sm leading-relaxed mb-6">
                        Award-winning interior design studio crafting timeless, modern earth-tone environments.
                    </p>
                </div>

                <div>
                    <h4 className="font-heading text-lg mb-6 text-white">Quick Links</h4>
                    <ul className="space-y-3 text-sm text-[#A1A1A1]">
                        <li><Link href="/" className="hover:text-primary transition-colors">Home</Link></li>
                        <li><Link href="/portfolio" className="hover:text-primary transition-colors">Portfolio</Link></li>
                        <li><Link href="/services" className="hover:text-primary transition-colors">Services</Link></li>
                        <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-heading text-lg mb-6 text-white">Contact</h4>
                    <ul className="space-y-3 text-sm text-[#A1A1A1]">
                        <li>{siteData.general.phone}</li>
                        <li>{siteData.general.email}</li>
                        <li className="max-w-[200px]">{siteData.general.address}</li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-heading text-lg mb-6 text-white">Socials</h4>
                    <ul className="space-y-3 text-sm text-[#A1A1A1]">
                        <li><a href={siteData.general.socials.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">Instagram</a></li>
                        <li><a href={siteData.general.socials.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">Facebook</a></li>
                        <li><a href={siteData.general.socials.pinterest} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">Pinterest</a></li>
                    </ul>
                </div>
            </div>

            <div className="container mx-auto px-6 md:px-12 mt-16 pt-8 border-t border-white/10 text-center text-sm text-[#A1A1A1]">
                &copy; {new Date().getFullYear()} {siteData.general.companyName}. All rights reserved.
            </div>
        </footer>
    );
}
