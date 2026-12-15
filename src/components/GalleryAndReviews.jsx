import React, { useState, useEffect } from 'react';
import { Image as ImageIcon, FileText, MessageCircle, X } from 'lucide-react';
import { fetchInsights } from '../api';
import { CONTACT } from '../constants/contact';
import { InstagramIcon, YouTubeIcon } from './SocialIcons';

export default function GalleryAndReviews({ initialTab = 'Gallery', onNavigatePage }) {
  const [activeTab, setActiveTab] = useState(initialTab);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedBlog, setSelectedBlog] = useState(null);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const data = await fetchInsights(activeTab === 'Blogs' ? 'Blog' : 'Gallery');
      setItems(data);
      setLoading(false);
    };
    load();
  }, [activeTab]);

  const handleSwitchTab = (tab) => {
    setActiveTab(tab);
    if (onNavigatePage) {
      onNavigatePage(tab === 'Blogs' ? 'blogs' : 'gallery');
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="bg-neutral-50 border border-neutral-200 p-6 sm:p-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-[10px] uppercase tracking-[0.24em] font-bold text-[#3e8914] block">
            Segment 03 — Insights
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#181c18] mt-1">
            {activeTab === 'Blogs' ? 'Blogs' : 'Gallery'}
          </h1>
          <p className="text-xs sm:text-sm text-neutral-600 mt-2 max-w-xl">
            {activeTab === 'Blogs'
              ? 'Stories, cultivation tips, and guides from Natrulir Microgreens.'
              : 'Visual moments from our microgreens farm, kits, and food collections.'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => handleSwitchTab('Gallery')}
            className={`px-5 py-2.5 text-xs uppercase tracking-[0.14em] font-semibold border transition ${
              activeTab === 'Gallery'
                ? 'bg-[#181c18] text-white border-[#181c18]'
                : 'bg-white text-[#181c18] border-neutral-300 hover:bg-neutral-100'
            }`}
          >
            Gallery
          </button>
          <button
            onClick={() => handleSwitchTab('Blogs')}
            className={`px-5 py-2.5 text-xs uppercase tracking-[0.14em] font-semibold border transition ${
              activeTab === 'Blogs'
                ? 'bg-[#181c18] text-white border-[#181c18]'
                : 'bg-white text-[#181c18] border-neutral-300 hover:bg-neutral-100'
            }`}
          >
            Blogs
          </button>
        </div>
      </div>

      {loading ? (
        <div className="py-16 text-center text-xs uppercase tracking-widest text-neutral-500">
          Loading {activeTab}...
        </div>
      ) : items.length === 0 ? (
        <div className="bg-white border border-neutral-200 p-10 text-center space-y-5">
          <div className="w-12 h-12 bg-neutral-100 border border-neutral-200 text-[#3e8914] flex items-center justify-center mx-auto">
            {activeTab === 'Blogs' ? <FileText className="w-6 h-6" /> : <ImageIcon className="w-6 h-6" />}
          </div>
          <div>
            <h2 className="font-serif text-2xl font-bold text-[#181c18]">
              {activeTab === 'Blogs' ? 'No Blog Posts Published Yet' : 'Gallery Updating Soon'}
            </h2>
            <p className="text-xs text-neutral-600 mt-1 max-w-md mx-auto">
              Follow our official channels for daily farm updates, or publish entries directly from the Admin Console.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={CONTACT.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#181c18] hover:bg-[#3e8914] text-white text-xs uppercase tracking-wider font-semibold transition"
            >
              <InstagramIcon className="w-4 h-4" /> @{CONTACT.instagramId}
            </a>
            <a
              href={CONTACT.youtubeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-neutral-100 border border-neutral-300 text-[#181c18] text-xs uppercase tracking-wider font-semibold hover:bg-neutral-200 transition"
            >
              <YouTubeIcon className="w-4 h-4 text-[#3e8914]" /> YouTube
            </a>
            <a
              href={CONTACT.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#3e8914] text-white text-xs uppercase tracking-wider font-semibold hover:bg-[#181c18] transition"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp Us
            </a>
          </div>
        </div>
      ) : activeTab === 'Gallery' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <div key={item.id} className="bg-white border border-neutral-200 overflow-hidden">
              {item.image && (
                <div className="aspect-[4/3] bg-neutral-100 border-b border-neutral-200 overflow-hidden">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                </div>
              )}
              <div className="p-5">
                {item.tag && (
                  <span className="text-[10px] uppercase tracking-[0.18em] font-bold text-[#3e8914]">
                    {item.tag}
                  </span>
                )}
                <h3 className="font-serif text-lg font-bold text-[#181c18] mt-1">{item.title}</h3>
                {item.subtitle && (
                  <p className="text-xs text-neutral-600 mt-1">{item.subtitle}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {items.map((post) => (
            <article key={post.id} className="bg-white border border-neutral-200 p-6 flex flex-col justify-between">
              <div>
                {post.image && (
                  <div className="aspect-[16/9] bg-neutral-100 border border-neutral-200 mb-4 overflow-hidden">
                    <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
                  </div>
                )}
                <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.16em] text-[#3e8914] font-bold">
                  <span>{post.tag || 'Natrulir Blog'}</span>
                  <span className="text-neutral-500">{new Date(post.createdAt).toLocaleDateString()}</span>
                </div>
                <h3 className="font-serif text-2xl font-bold text-[#181c18] mt-2">{post.title}</h3>
                {post.subtitle && (
                  <p className="text-xs text-neutral-600 mt-2 leading-relaxed">{post.subtitle}</p>
                )}
              </div>

              {post.content && (
                <button
                  onClick={() => setSelectedBlog(post)}
                  className="mt-5 self-start px-4 py-2 bg-[#181c18] hover:bg-[#3e8914] text-white text-[11px] uppercase tracking-wider font-semibold transition"
                >
                  Read Article →
                </button>
              )}
            </article>
          ))}
        </div>
      )}

      {selectedBlog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <div className="w-full max-w-2xl bg-white border border-neutral-300 shadow-2xl max-h-[88vh] flex flex-col overflow-hidden">
            <div className="p-6 bg-neutral-50 border-b border-neutral-200 flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#3e8914]">
                  {selectedBlog.tag || 'Blog Article'}
                </span>
                <h2 className="font-serif text-2xl font-bold text-[#181c18]">{selectedBlog.title}</h2>
              </div>
              <button
                onClick={() => setSelectedBlog(null)}
                className="w-8 h-8 border border-neutral-300 bg-white flex items-center justify-center text-[#181c18] hover:bg-[#181c18] hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto space-y-4">
              {selectedBlog.image && (
                <img src={selectedBlog.image} alt={selectedBlog.title} className="w-full max-h-64 object-cover border border-neutral-200" />
              )}
              {selectedBlog.subtitle && (
                <p className="text-sm font-semibold text-[#181c18]">{selectedBlog.subtitle}</p>
              )}
              <div className="text-xs sm:text-sm text-neutral-700 leading-relaxed whitespace-pre-line">
                {selectedBlog.content}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
