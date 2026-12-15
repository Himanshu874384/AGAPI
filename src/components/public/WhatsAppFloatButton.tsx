import { MessageCircle } from "lucide-react";
import { publicEnv } from "@/lib/env";

/**
 * Floating WhatsApp support pill.
 * Renders ONLY when NEXT_PUBLIC_WHATSAPP_NUMBER is configured.
 */
export function WhatsAppFloatButton() {
  if (!publicEnv.whatsappNumber) {
    return null;
  }

  const digits = publicEnv.whatsappNumber.replace(/\D/g, "");
  if (!digits) return null;

  const href = `https://wa.me/${digits}?text=${encodeURIComponent(
    "Hello AGAPI Care Team, I would like assistance with elder-care services in Kanpur."
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with AGAPI on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex h-12 items-center gap-2 rounded-full bg-[#0d0c22] px-5 text-[14px] font-bold text-[#ffffff] shadow-level-4 transition-colors hover:bg-[#3a3546]"
    >
      <MessageCircle className="h-4 w-4 text-[#ea4c89]" />
      <span className="hidden sm:inline">WhatsApp Support</span>
    </a>
  );
}
