import React from 'react';
import { X, Calendar, User, ArrowRight, BookOpen } from 'lucide-react';
import { CONTACT_INFO } from '../data';
import { BlogPost } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface BlogModalProps {
  post: BlogPost | null;
  onClose: () => void;
}

export default function BlogModal({ post, onClose }: BlogModalProps) {
  if (!post) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-neutral-900/70 backdrop-blur-xs"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', duration: 0.4 }}
          className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden z-10 border border-neutral-100 flex flex-col max-h-[90vh]"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 bg-white/70 backdrop-blur-md p-1.5 rounded-full text-neutral-800 hover:text-[#D71920] hover:bg-white shadow-md transition-all border border-neutral-100"
            aria-label="Close blog modal"
          >
            <X size={18} />
          </button>

          {/* Banner Image */}
          <div className="w-full h-48 md:h-64 relative bg-neutral-200">
            <img
              src={post.image}
              alt={post.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
            
            <div className="absolute bottom-4 left-4 right-4">
              <span className="bg-[#D71920] text-white text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-md mb-2 inline-block">
                Maintenance Guide
              </span>
              <h2 className="text-lg md:text-2xl font-bold text-white leading-tight">
                {post.title}
              </h2>
            </div>
          </div>

          {/* Scrolling Content Block */}
          <div className="overflow-y-auto p-6 md:p-8 flex-1">
            {/* Meta tags */}
            <div className="flex flex-wrap items-center gap-4 text-xs text-neutral-500 font-mono mb-6 pb-4 border-b border-neutral-100">
              <div className="flex items-center gap-1.5">
                <Calendar size={14} className="text-[#003A8C]" />
                {post.date}
              </div>
              <div className="flex items-center gap-1.5">
                <User size={14} className="text-[#003A8C]" />
                {post.author}
              </div>
              <div className="flex items-center gap-1.5">
                <BookOpen size={14} className="text-[#003A8C]" />
                5 Min Read
              </div>
            </div>

            {/* Content Details */}
            <div className="prose prose-neutral max-w-none text-neutral-700 text-sm md:text-base leading-relaxed space-y-4">
              {post.content.split('\n\n').map((paragraph, index) => {
                if (paragraph.startsWith('### ')) {
                  return (
                    <h4 key={index} className="text-neutral-900 font-bold text-base md:text-lg pt-2">
                      {paragraph.replace('### ', '')}
                    </h4>
                  );
                }
                if (paragraph.startsWith('- ')) {
                  return (
                    <ul key={index} className="list-disc pl-5 py-1 space-y-1 text-sm md:text-base">
                      {paragraph.split('\n').map((item, innerIdx) => (
                        <li key={innerIdx}>{item.replace('- ', '')}</li>
                      ))}
                    </ul>
                  );
                }
                return (
                  <p key={index}>
                    {paragraph}
                  </p>
                );
              })}
            </div>

            {/* Premium action helper inside article */}
            <div className="mt-8 bg-[#061B45] text-white p-5 rounded-xl border border-neutral-800 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="text-center md:text-left">
                <h4 className="font-bold text-sm md:text-base">Experiencing these symptoms in your vehicle?</h4>
                <p className="text-xs text-neutral-400 mt-1">Don't ignore structural wear. Let our technical spares advisers source your direct OEM equivalent today.</p>
              </div>
              <a
                href={CONTACT_INFO.mainWhatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#D71920] hover:bg-white hover:text-[#061B45] text-white text-xs font-semibold py-2.5 px-4 rounded-lg transition-colors inline-flex items-center gap-1.5 shrink-0"
              >
                Inquire Core Part <ArrowRight size={14} />
              </a>
            </div>
            
            {/* Tags footer */}
            <div className="mt-6 flex flex-wrap gap-1.5">
              {post.tags.map((tag, idx) => (
                <span key={idx} className="bg-neutral-100 text-neutral-600 text-xs px-2.5 py-1 rounded-md font-medium">
                  #{tag}
                </span>
              ))}
            </div>
          </div>
          
          <div className="border-t border-neutral-100 p-4 bg-neutral-50 flex items-center justify-end">
            <button
              onClick={onClose}
              className="bg-neutral-800 hover:bg-neutral-900 text-white text-xs font-semibold px-4 py-2 rounded-lg transition-colors"
            >
              Close Article
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
