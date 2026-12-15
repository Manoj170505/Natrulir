import React from 'react';
import { LayoutDashboard, MessageCircle, Mail } from 'lucide-react';
import { CONTACT } from '../constants/contact';
import { InstagramIcon, YouTubeIcon } from './SocialIcons';
import logoIcon from '../assets/logo-icon.png';
import logoWordmarkDark from '../assets/logo-wordmark-dark.png';

export default function Footer({ categories = [], onSelectCategory, onOpenTracker, onNavigatePage }) {
  const microgreensCategories = categories.filter((c) => (c.segment || 'Microgreens') === 'Microgreens');
  const foodCategories = categories.filter((c) => c.segment === 'Food Products');

  return (
    <footer className="bg-neutral-50 text-[#181c18] pt-12 pb-8 border-t border-neutral-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-10 border-b border-neutral-200">
          {/* Brand Col with Uploaded Logo */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <img src={logoIcon} alt="Natrulir emblem" className="h-9 w-9 object-contain" />
              <img src={logoWordmarkDark} alt="Natrulir" className="h-7 w-auto object-contain" />
            </div>
            <p className="text-xs text-neutral-600 leading-relaxed">
              Fresh microgreens, growing kits, seeds, workshops, and natural food products.
            </p>
            <a
              href="http://localhost:5174"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-white bg-[#181c18] hover:bg-[#3e8914] px-3 py-1.5 font-bold transition"
            >
              <LayoutDashboard className="w-3.5 h-3.5" /> Admin Console
            </a>
          </div>

          {/* 1. Microgreens */}
          <div className="space-y-3">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#3e8914]">
              1. Microgreens
            </h4>
            <ul className="space-y-2 text-xs text-neutral-600">
              {microgreensCategories.map((cat) => (
                <li key={cat.id}>
                  <button
                    onClick={() => onSelectCategory(cat.name)}
                    className="hover:text-[#3e8914] transition text-left"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* 2. Food Products */}
          <div className="space-y-3">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#3e8914]">
              2. Food Products
            </h4>
            <ul className="space-y-2 text-xs text-neutral-600">
              {foodCategories.map((cat) => (
                <li key={cat.id}>
                  <button
                    onClick={() => onSelectCategory(cat.name)}
                    className="hover:text-[#3e8914] transition text-left"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. Insights */}
          <div className="space-y-3">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#3e8914]">
              3. Insights
            </h4>
            <ul className="space-y-2 text-xs text-neutral-600">
              <li>
                <button onClick={() => onNavigatePage('gallery')} className="hover:text-[#3e8914] transition text-left">
                  Gallery
                </button>
              </li>
              <li>
                <button onClick={() => onNavigatePage('blogs')} className="hover:text-[#3e8914] transition text-left">
                  Blogs
                </button>
              </li>
              <li>
                <button onClick={onOpenTracker} className="hover:text-[#3e8914] transition text-left">
                  Track Order Status
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-3">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#3e8914]">
              Contact Us
            </h4>
            <ul className="space-y-2.5 text-xs text-[#181c18]">
              <li>
                <a
                  href={CONTACT.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#3e8914] transition"
                >
                  <MessageCircle className="w-4 h-4 text-[#3e8914] shrink-0" />
                  <span>{CONTACT.whatsappNumber}</span>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.emailUrl}
                  className="inline-flex items-center gap-2 hover:text-[#3e8914] transition break-all"
                >
                  <Mail className="w-4 h-4 text-[#3e8914] shrink-0" />
                  <span>{CONTACT.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#3e8914] transition"
                >
                  <InstagramIcon className="w-4 h-4 text-[#3e8914] shrink-0" />
                  <span>@{CONTACT.instagramId}</span>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.youtubeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#3e8914] transition"
                >
                  <YouTubeIcon className="w-4 h-4 text-[#3e8914] shrink-0" />
                  <span>YouTube Channel</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] text-neutral-500 gap-3">
          <p>© {new Date().getFullYear()} Natrulir Microgreens. All rights reserved.</p>
          <span>WhatsApp: {CONTACT.whatsappNumber} • {CONTACT.email}</span>
        </div>
      </div>
    </footer>
  );
}
