import { MessageCircle } from "lucide-react";
import { publicEnv } from "@/lib/env";

/**
 * Floating WhatsApp support shortcut.
 * Renders ONLY when a verified business WhatsApp number is configured.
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
      className="fixed bottom-5 right-5 z-40 inline-flex h-11 items-center gap-2 rounded-lg bg-[#173D32] px-4 text-[13px] font-medium text-[#FFFFFF] border border-[#B69A65]/50 shadow-md transition-colors hover:bg-[#102E26]"
    >
      <MessageCircle className="h-4 w-4 text-[#B69A65]" />
      <span className="hidden sm:inline">WhatsApp Support</span>
    </a>
  );
}
