import React, { useState, useRef, useEffect } from "react";
import { Message, Product } from "../types";
import { Send, Sparkles, X, ShoppingBag, ArrowLeft, Loader2, Sparkle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface AIHelperProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

export default function AIHelper({ products, onSelectProduct }: AIHelperProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "model",
      text: "Hello! I'm **Helpy**, your personal AI Shopping Assistant. Ask me anything about our products, seek comparison help, or let me recommend some neat options based on your budget! \n\n*Try asking: 'Compare noise-cancelling headphones' or 'Best gadgets under ₹5,000'*",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [warningText, setWarningText] = useState<string | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to latest message
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userMessage: Message = {
      role: "user",
      text: inputText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText("");
    setIsLoading(true);
    setWarningText(null);

    try {
      const response = await fetch("/api/copilot", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message: userMessage.text,
          // Exclude first message to keep context concise
          history: messages.slice(1).map(m => ({ role: m.role, text: m.text })),
          productsContext: products
        })
      });

      if (!response.ok) {
        throw new Error("Failed to communicate with shopping helper.");
      }

      const data = await response.json();
      
      if (data.warning) {
        setWarningText(data.warning);
      }

      setMessages((prev) => [...prev, {
        role: "model",
        text: data.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);

    } catch (err: any) {
      setMessages((prev) => [...prev, {
        role: "model",
        text: "I apologize, but I encountered an issue reaching my core service. Let's make sure our connections are healthy and try again in a bit!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  // Extract products mentioned in text to show quick preview card links
  const getMentionedProducts = (text: string) => {
    return products.filter(p => {
      const titleWords = p.title.toLowerCase();
      // Look for significant substrings
      return text.toLowerCase().includes(titleWords.split(" ")[0]) || 
             text.toLowerCase().includes(p.category.toLowerCase().split(" ")[0]);
    }).slice(0, 2);
  };

  return (
    <>
      {/* Floating Action Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white rounded-full p-4 shadow-xl flex items-center justify-center gap-2 group relative border border-blue-500/30"
          id="ai-helper-fab"
        >
          <Sparkles className="w-6 h-6 animate-pulse" />
          <span className="max-w-0 overflow-hidden group-hover:max-w-36 transition-all duration-300 ease-out whitespace-nowrap text-sm font-medium">
            AI Assistant
          </span>
          <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500"></span>
          </span>
        </motion.button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            className="fixed top-0 right-0 z-50 h-full w-full sm:w-96 bg-white shadow-2xl flex flex-col border-l border-slate-200"
            id="ai-helper-drawer"
          >
            {/* Header */}
            <div className="p-4 border-b border-slate-100 bg-slate-900 text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="bg-blue-600/20 text-blue-400 p-2 rounded-xl">
                  <Sparkle className="w-5 h-5 fill-current" />
                </div>
                <div>
                  <h3 className="font-bold text-sm tracking-tight">AI Deal Assistant</h3>
                  <div className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" />
                    <span className="text-[10px] text-zinc-400">Online & Ready</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="hover:bg-zinc-800 p-1.5 rounded-lg transition-colors text-zinc-400"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Warning bar for Fallback State (if key is missing) */}
            {warningText && (
              <div className="bg-amber-50 text-amber-800 px-3 py-1.5 text-xs border-b border-amber-200 flex items-center gap-1.5 font-medium">
                <span className="bg-amber-500 text-white font-mono rounded w-3.5 h-3.5 flex items-center justify-center scale-90">i</span>
                {warningText}
              </div>
            )}

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
              {messages.map((m, idx) => {
                const isModel = m.role === "model";
                const mentions = isModel ? getMentionedProducts(m.text) : [];

                return (
                  <div key={idx} className={`flex flex-col ${isModel ? "items-start" : "items-end"}`}>
                    <div className="text-[10px] text-zinc-400 mb-1 px-1">
                      {isModel ? "Helpy Advisor" : "You"} • {m.timestamp}
                    </div>
                    
                    <div className={`p-3 rounded-2xl text-xs max-w-[85%] shadow-sm ${
                      isModel 
                        ? "bg-white text-slate-800 border border-slate-100 rounded-tl-none leading-relaxed" 
                        : "bg-blue-600 text-white rounded-tr-none"
                    }`}>
                      {/* Simplistic Markdown renderer */}
                      <p className="whitespace-pre-line">
                        {m.text.split("**").map((part, i) => i % 2 === 1 ? <strong key={i} className="font-semibold text-blue-600 dark:text-inherit">{part}</strong> : part)}
                      </p>
                    </div>

                    {/* Mentioned products quick suggest list */}
                    {isModel && mentions.length > 0 && (
                      <div className="mt-2 space-y-1.5 w-full max-w-[85%]">
                        <span className="text-[10px] text-zinc-500 block px-1">Recommended card links:</span>
                        {mentions.map((p) => (
                          <div 
                            key={p.id}
                            className="bg-white border hover:border-blue-300 rounded-xl p-2.5 transition-all text-xs flex items-center justify-between shadow-sm cursor-pointer hover:shadow-md"
                            onClick={() => {
                              onSelectProduct(p);
                              setIsOpen(false);
                            }}
                          >
                            <div className="flex items-center gap-2 overflow-hidden mr-2">
                              <img src={p.image || undefined} className="w-8 h-8 rounded-lg object-cover flex-shrink-0" alt="" referrerPolicy="no-referrer" />
                              <div className="overflow-hidden">
                                <p className="font-bold truncate text-slate-800">{p.title}</p>
                                <p className="text-[10px] text-zinc-500 font-medium">{p.category} • {p.price}</p>
                              </div>
                            </div>
                            <button className="bg-blue-50 text-blue-600 px-2 py-1 rounded-lg text-[10px] hover:bg-blue-100 transition-colors shrink-0 font-medium font-mono">
                              View
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              {isLoading && (
                <div className="flex items-start flex-col">
                  <span className="text-[10px] text-zinc-400 mb-1 px-1">Helpy is thinking...</span>
                  <div className="bg-white border rounded-2xl rounded-tl-none p-4 shadow-sm flex items-center gap-2">
                    <Loader2 className="w-4 h-4 text-blue-600 animate-spin" />
                    <span className="text-xs text-zinc-500">Searching and compiling best solutions...</span>
                  </div>
                </div>
              )}

              <div ref={chatEndRef} />
            </div>

            {/* Input Form */}
            <form onSubmit={handleSendMessage} className="p-3 border-t border-slate-100 bg-white flex items-center gap-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Ask about a gadget or request suggestions..."
                disabled={isLoading}
                className="flex-1 bg-slate-50 hover:bg-slate-100 focus:bg-white text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-slate-800 disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={isLoading || !inputText.trim()}
                className="bg-blue-600 hover:bg-blue-700 text-white p-2.5 rounded-xl disabled:opacity-40 transition-all shadow-md active:scale-95 flex-shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
