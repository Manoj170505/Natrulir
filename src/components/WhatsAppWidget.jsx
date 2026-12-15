import React from 'react';
import { CONTACT } from '../constants/contact';
import { WhatsAppIcon } from './SocialIcons';

export default function WhatsAppWidget() {
  return (
    <a
      href={CONTACT.whatsappUrl}
      target="_blank"
      rel="noreferrer"
      aria-label="Direct text with us on WhatsApp"
      title={`WhatsApp: ${CONTACT.whatsappNumber}`}
      className="fixed bottom-6 right-6 z-40 group flex items-center gap-2.5 bg-white hover:bg-[#3e8914] text-[#181c18] hover:text-white border border-neutral-300 hover:border-[#3e8914] px-4 py-3 shadow-xl transition-colors"
    >
      <WhatsAppIcon className="w-5 h-5 text-[#3e8914] group-hover:text-white shrink-0 transition-colors" />
      <div className="flex flex-col leading-tight">
        <span className="text-[10px] uppercase tracking-[0.16em] text-neutral-500 group-hover:text-white/90 font-bold">
          Text With Us
        </span>
        <span className="text-xs font-semibold">
          WhatsApp
        </span>
      </div>
    </a>
  );
}
