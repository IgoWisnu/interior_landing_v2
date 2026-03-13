"use client";

import { siteData } from "@/data/content";
import { MessageCircle } from "lucide-react";

export function WhatsAppButton() {
    const handleChat = () => {
        window.open(`https://wa.me/${siteData.general.whatsapp}`, "_blank");
    };

    return (
        <button
            onClick={handleChat}
            className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:bg-[#20bd5a] hover:scale-110 transition-all duration-300"
            aria-label="Chat on WhatsApp"
        >
            <MessageCircle size={28} />
        </button>
    );
}
