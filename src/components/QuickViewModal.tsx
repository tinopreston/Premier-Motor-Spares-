import React from 'react';
import { X, CheckCircle, ShoppingBag, ArrowRight } from 'lucide-react';
import { getWhatsAppUrl, generateProductInquiryMessage } from '../data';
import { Product } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
}

export default function QuickViewModal({ product, onClose }: QuickViewModalProps) {
  if (!product) return null;

  const whatsappMessage = generateProductInquiryMessage(product.name, product.partNumber);
  const whatsappUrl = getWhatsAppUrl(whatsappMessage);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-neutral-900/60 backdrop-blur-xs"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', duration: 0.4 }}
          className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl overflow-hidden z-10 border border-neutral-100 flex flex-col md:flex-row"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 bg-white/80 backdrop-blur-md p-1.5 rounded-full text-neutral-800 hover:text-[#D71920] hover:bg-white shadow-md transition-all border border-neutral-100"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>

          {/* Product Image Section */}
          <div className="w-full md:w-1/2 h-64 md:h-auto bg-neutral-100 relative flex items-center justify-center overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            
            {/* Status bar */}
            <div className="absolute top-4 left-4 flex gap-2">
              {product.inStock ? (
                <span className="bg-emerald-500 text-white text-xs font-semibold px-2.5 py-1 rounded-full shadow-sm flex items-center gap-1">
                  <CheckCircle size={12} /> In Stock
                </span>
              ) : (
                <span className="bg-amber-500 text-white text-xs font-semibold px-2.5 py-1 rounded-full shadow-sm">
                  Inquire Stock
                </span>
              )}
            </div>

            <div className="absolute bottom-4 left-4 bg-black/70 text-white font-mono text-xs px-2.5 py-1.5 rounded-md">
              No: {product.partNumber}
            </div>
          </div>

          {/* Product Info Section */}
          <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col justify-between max-h-[80vh] md:max-h-none overflow-y-auto">
            <div>
              <span className="text-xs font-semibold text-[#003A8C] uppercase tracking-wider">
                {product.categoryName}
              </span>
              <h2 className="text-xl md:text-2xl font-bold text-neutral-900 mt-1 mb-2">
                {product.name}
              </h2>

              {product.price && (
                <div className="text-[#D71920] font-bold text-2xl font-mono mb-4">
                  {product.price}
                </div>
              )}

              <p className="text-neutral-600 text-sm leading-relaxed mb-4">
                {product.description}
              </p>

              {/* Outstanding Benefits */}
              <div className="bg-neutral-50 border-l-8 border-l-[#D71920] p-3 rounded-r-lg mb-4">
                <p className="text-xs font-semibold uppercase text-neutral-500 tracking-wider">Guaranteed Benefit</p>
                <p className="text-neutral-800 text-sm font-medium mt-0.5">{product.benefit}</p>
              </div>

              {/* Compatible Vehicle Matches */}
              <div className="mb-6">
                <span className="text-xs font-semibold uppercase text-neutral-500 tracking-wider block mb-2">Compatible Models</span>
                <div className="flex flex-wrap gap-1.5">
                  {product.compatibleBrands.map((brand, idx) => (
                    <span key={idx} className="bg-neutral-100 text-neutral-700 text-xs px-2.5 py-1 rounded-md font-medium">
                      {brand}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col gap-2 pt-4 border-t border-neutral-100">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#D71920] hover:bg-[#061B45] text-white py-3 px-4 rounded-xl text-sm font-semibold transition-colors flex items-center justify-center gap-2 shadow-lg shadow-red-500/15"
              >
                <ShoppingBag size={18} />
                Ask on WhatsApp
              </a>
              <button
                onClick={onClose}
                className="w-full bg-neutral-100 hover:bg-neutral-200 text-neutral-700 py-2 py-2.5 rounded-xl text-xs font-medium transition-colors"
              >
                Go Back
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
