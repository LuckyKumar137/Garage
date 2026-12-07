import { MessageCircle } from 'lucide-react';
import { WHATSAPP_BASE_URL } from '../data/garageData';

export function WhatsAppFloatingButton() {
  return (
    <a
      href={WHATSAPP_BASE_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Apex AutoCare on WhatsApp"
      title="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 w-13 h-13 rounded-full bg-[#25D366] hover:bg-[#2EE372] text-[#0A0B0D] shadow-lg shadow-black/40 flex items-center justify-center transition-transform duration-150 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0C0E]"
    >
      <MessageCircle className="w-6 h-6" aria-hidden="true" />
    </a>
  );
}
