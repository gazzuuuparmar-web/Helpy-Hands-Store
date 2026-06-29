import React, { useState } from "react";
import { Product } from "../types";
import { X, Scale, ExternalLink, Check, Trash2, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface CompareDrawerProps {
  compareList: Product[];
  onRemove: (product: Product) => void;
  onClear: () => void;
}

export default function CompareDrawer({ compareList, onRemove, onClear }: CompareDrawerProps) {
  const [modalOpen, setModalOpen] = useState(false);

  if (compareList.length === 0) return null;

  return (
    <>
      {/* Drawer Bar floating at bottom of screen */}
      <div className="fixed bottom-0 left-0 right-0 bg-slate-900 border-t border-slate-800 text-white p-4.5 z-40 shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
        
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-red-500 rounded-xl text-white shrink-0 animate-bounce">
            <Scale className="w-5 h-5" />
          </div>
          <div>
            <p className="font-extrabold text-sm text-white">Compare Products ({compareList.length})</p>
            <p className="text-zinc-400 text-[11px]">Select up to 3 items to study side-by-side specs.</p>
          </div>
        </div>

        {/* Small thumbnail previews list */}
        <div className="flex items-center gap-2 overflow-x-auto max-w-full">
          {compareList.map((p) => (
            <div key={p.id} className="relative bg-slate-800 border border-slate-700/80 p-1 rounded-xl flex items-center justify-center shrink-0 w-11 h-11 group">
              <img src={p.image || undefined} className="w-9 h-9 object-contain" alt="" referrerPolicy="no-referrer" />
              <button
                onClick={() => onRemove(p)}
                className="absolute -top-1.5 -right-1.5 bg-red-500 text-white rounded-full p-0.5 hover:bg-red-600 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity transition-transform hover:scale-105 cursor-pointer"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>

        {/* Clicks triggers */}
        <div className="flex items-center gap-2.5 shrink-0 w-full sm:w-auto">
          <button
            onClick={onClear}
            className="flex-1 sm:flex-none text-[11px] font-bold text-zinc-400 hover:text-white uppercase tracking-wider px-3.5 py-2.5 hover:bg-slate-800 rounded-xl transition-all font-mono cursor-pointer"
          >
            Clear List
          </button>
          <button
            onClick={() => setModalOpen(true)}
            className="flex-1 sm:flex-none bg-red-500 hover:bg-red-600 text-white text-[11px] font-extrabold uppercase tracking-wider px-5 py-2.5 rounded-xl transition-all shadow-md active:scale-95 cursor-pointer flex items-center justify-center gap-1"
          >
            Compare Products
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>

      {/* Actual Compare Spreadsheet Modal overlay */}
      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl w-full max-w-4xl shadow-2xl overflow-hidden border border-zinc-100 flex flex-col"
            >
              {/* Header */}
              <div className="bg-slate-900 p-5 text-white flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Scale className="w-5 h-5 text-red-500" />
                  <h3 className="font-extrabold text-sm tracking-tight uppercase font-mono">Side-by-Side Marketplace Comparison</h3>
                </div>
                <button
                  onClick={() => setModalOpen(false)}
                  className="hover:bg-slate-800 p-1.5 rounded-lg text-zinc-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Spreadsheets body */}
              <div className="p-6 overflow-x-auto max-w-full">
                <table className="w-full text-left border-collapse table-fixed min-w-[700px]">
                  <thead>
                    <tr className="border-b border-zinc-100">
                      <th className="py-4 text-[11px] font-mono font-bold text-zinc-400 uppercase tracking-wider w-[20%]">Attributes</th>
                      {compareList.map((p) => (
                        <th key={p.id} className="py-4 px-3 text-slate-900 w-[26.6%]">
                          <div className="flex flex-col items-center text-center space-y-2">
                            <img src={p.image || undefined} className="w-16 h-16 object-contain bg-zinc-50 rounded-xl p-2 border" alt="" referrerPolicy="no-referrer" />
                            <h4 className="font-extrabold text-xs leading-snug line-clamp-2 min-h-[32px]">{p.title}</h4>
                            <span className="text-[9px] font-mono tracking-wider font-bold uppercase bg-zinc-100 text-zinc-600 px-2 py-0.5 rounded-lg inline-block">
                              {p.category}
                            </span>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  
                  <tbody className="text-xs divide-y divide-zinc-100">
                    {/* Price */}
                    <tr>
                      <td className="py-4 text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-wider">Market Price</td>
                      {compareList.map((p) => (
                        <td key={p.id} className="py-4 px-3 text-center font-extrabold text-slate-900 text-sm">
                          {p.price}
                        </td>
                      ))}
                    </tr>

                    {/* Average Stars */}
                    <tr>
                      <td className="py-4 text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-wider">Evaluation Score</td>
                      {compareList.map((p) => (
                        <td key={p.id} className="py-4 px-3 text-center">
                          <div className="flex items-center justify-center gap-1 font-bold text-slate-800">
                            <span className="font-mono text-[11px]">{p.rating} ★</span>
                            <span className="text-[10px] text-zinc-400">({p.reviewCount} reviews)</span>
                          </div>
                        </td>
                      ))}
                    </tr>

                    {/* Highlights Description */}
                    <tr>
                      <td className="py-4 text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-wider">Curation Overview</td>
                      {compareList.map((p) => (
                        <td key={p.id} className="py-4 px-3 text-zinc-500 font-normal leading-relaxed text-[11px]">
                          {p.desc}
                        </td>
                      ))}
                    </tr>

                    {/* Features bullets */}
                    <tr>
                      <td className="py-4 text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-wider">Best Pros</td>
                      {compareList.map((p) => (
                        <td key={p.id} className="py-4 px-3">
                          <ul className="space-y-1">
                            {p.features?.slice(0, 3).map((f, i) => (
                              <li key={i} className="flex items-start gap-1 text-[11px] text-zinc-650 leading-relaxed">
                                <Check className="w-3 h-3 text-emerald-500 flex-shrink-0 mt-0.5" />
                                <span>{f}</span>
                              </li>
                            ))}
                          </ul>
                        </td>
                      ))}
                    </tr>

                    {/* Outbound Link triggers */}
                    <tr>
                      <td className="py-4 text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-wider">Market Links</td>
                      {compareList.map((p) => (
                        <td key={p.id} className="py-4 px-3 text-center">
                          <a
                            href={p.link}
                            target="_blank"
                            rel="noopener sans-serif noreferrer"
                            className="bg-red-500 hover:bg-red-600 text-white font-extrabold text-[10px] uppercase tracking-wider py-2 px-4 rounded-xl inline-flex items-center gap-1 shadow-sm transition-all cursor-pointer"
                          >
                            <span>Buy Item</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </td>
                      ))}
                    </tr>

                    {/* Trash remove row */}
                    <tr>
                      <td className="py-4 text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-wider">Trash Item</td>
                      {compareList.map((p) => (
                        <td key={p.id} className="py-4 px-3 text-center">
                          <button
                            onClick={() => onRemove(p)}
                            className="text-red-500 hover:text-red-700 text-[10px] font-bold inline-flex items-center gap-1 uppercase transition-colors shrink-0"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Remove</span>
                          </button>
                        </td>
                      ))}
                    </tr>

                  </tbody>
                </table>
              </div>

              {/* Bottom footer bar of modal */}
              <div className="bg-zinc-50 p-4 border-t flex justify-end">
                <button
                  onClick={() => setModalOpen(false)}
                  className="bg-slate-900 text-white font-bold text-xs uppercase tracking-wider px-5 py-2.5 rounded-xl transition-all hover:bg-slate-800"
                >
                  Close spreadsheet View
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
