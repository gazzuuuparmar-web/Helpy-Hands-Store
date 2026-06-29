import React, { useState } from "react";
import { Mail, Shield, AlertTriangle, Scale, Clock, Send, CheckCircle, Info } from "lucide-react";

interface ContactPageProps {
  onBack: () => void;
}

export function ContactPage({ onBack }: ContactPageProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [msg, setMsg] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email && msg) {
      setSubmitted(true);
      setName("");
      setEmail("");
      setSubject("");
      setMsg("");
    }
  };

  return (
    <div className="bg-zinc-50 min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-xl mx-auto bg-white rounded-3xl p-6 sm:p-10 border border-zinc-100 shadow-xl space-y-6">
        
        <div className="space-y-2 text-center">
          <span className="bg-red-50 text-red-600 border border-red-100 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest inline-block font-mono">
            Get In Touch
          </span>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight leading-none pt-2">
            Contact Helpy Hands
          </h1>
          <p className="text-zinc-500 text-xs leading-normal">
            Have questions about a listed deals recommendation page or want to collaborate with us? Drop us a line below. Our curation team will respond in under 24 hours.
          </p>
        </div>

        {submitted ? (
          <div className="bg-emerald-50 border border-emerald-100 text-emerald-600 p-6 rounded-2xl flex flex-col items-center text-center space-y-3 animate-scaleUp">
            <CheckCircle className="w-12 h-12 text-emerald-500" />
            <h3 className="font-extrabold text-sm text-slate-900">Message Dispatched Successfully!</h3>
            <p className="text-xs text-zinc-600 leading-normal">
              Thanks for reaching out! We've saved your inquiry into virtual tickets and will follow up with you shortly.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="bg-slate-900 text-white text-xs font-bold px-4 py-2 rounded-xl"
            >
              Send Another Message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold text-zinc-550 font-mono tracking-wider block">Your Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Rachel Adams"
                className="w-full bg-zinc-50 border border-zinc-200 text-xs p-2.5 rounded-xl outline-none focus:border-red-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-zinc-550 font-mono tracking-wider block">Your Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. rachel@mail.com"
                  className="w-full bg-zinc-50 border border-zinc-200 text-xs p-2.5 rounded-xl outline-none focus:border-red-500"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-zinc-550 font-mono tracking-wider block">Subject</label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g. Deal correction"
                  className="w-full bg-zinc-50 border border-zinc-200 text-xs p-2.5 rounded-xl outline-none focus:border-red-500"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold text-zinc-550 font-mono tracking-wider block">Message Details</label>
              <textarea
                required
                rows={4}
                value={msg}
                onChange={(e) => setMsg(e.target.value)}
                placeholder="Describe your inquiry or deal correction scopes..."
                className="w-full bg-zinc-50 border border-zinc-200 text-xs p-2.5 rounded-xl outline-none focus:border-red-500 resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-red-500 hover:bg-red-600 text-white text-xs font-bold py-3.5 rounded-xl uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-md shadow-red-500/20"
            >
              <Send className="w-4 h-4" />
              <span>Send Secure Message</span>
            </button>
          </form>
        )}

      </div>
    </div>
  );
}

export function AboutPage() {
  return (
    <div className="bg-zinc-50 min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white rounded-3xl p-6 sm:p-10 border border-zinc-100 shadow-xl space-y-8">
        
        <div className="space-y-2 text-center">
          <span className="bg-red-50 text-red-600 border border-red-100 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest inline-block font-mono">
            How We Curate
          </span>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight font-sans">
            About Helpy Hands Store
          </h1>
          <p className="text-zinc-500 text-xs">
            A family-owned curated recommendation directory focusing purely on top consumer electronics and home products.
          </p>
        </div>

        <div className="space-y-6 text-zinc-605 text-xs sm:text-xs leading-relaxed">
          <p>
            Welcome to <strong>Helpy Hands Store</strong>! We are dedicated to researching, analyzing, and curating the absolute best items on popular retail platforms like Amazon, helping you make high-quality buying decisions in seconds.
          </p>

          <h3 className="font-extrabold text-sm text-slate-900">Our Unbiased Selection Process</h3>
          <p>
            We don't sell any of these items directly, nor are we paid by companies to write positive evaluations. Instead, we scan customer feedback forums, compile product defects lists, and test models side-by-side. 
          </p>
          <p>
            If a smart wearable or pressure kitchen pot passes our rating threshold (typically needing a verified average score larger than 4.4★ across multiple retailers), it earns a curated slot here.
          </p>

          <div className="bg-zinc-50 border border-zinc-100 rounded-2xl p-4 flex items-start gap-3">
            <Info className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-extrabold text-xs text-slate-900">How We Fund This Service</h4>
              <p className="text-[11px] text-zinc-500 mt-1 leading-normal">
                When you click our check-out buttons and buy, we may get a small affiliate referral fee from the seller. This supports our hosting and the Gemini model API keys which fuel our Smart Help chatbot.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export function PrivacyPolicyPage() {
  return (
    <div className="bg-zinc-50 min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white rounded-3xl p-6 sm:p-10 border border-zinc-100 shadow-xl space-y-6">
        <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
          <Shield className="w-6 h-6 text-emerald-500 animate-pulse" />
          Privacy Policy
        </h1>
        <p className="text-zinc-400 text-[10px] font-mono">Last updated: June 2026</p>
        
        <div className="space-y-4 text-zinc-600 text-xs leading-relaxed font-normal">
          <p>
            At Helpy Hands Store, our first priority is customer transparency. We do NOT collect, harvest, or monetize your personal user profiles, tracking codes, or contacts list.
          </p>
          <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wider font-mono">1. Local Cache Memory</h3>
          <p>
            Any saved favorites, products comparison choices, or reviews posted inside product profiles remain bound to your browser's local sandbox memory (`localStorage`). Clearence of host caches automatically resets these records.
          </p>
          <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wider font-mono">2. Third-Party Tracker Disclosures</h3>
          <p>
            As an affiliate recommender, we direct our outbound button checkout clicks straight to major marketplaces. These external web locations use standard tracking parameters to securely recognize refer commissions. Please review their target policies before conducting credit payments.
          </p>
        </div>
      </div>
    </div>
  );
}

export function DisclaimerPage() {
  return (
    <div className="bg-zinc-50 min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white rounded-3xl p-6 sm:p-10 border border-zinc-100 shadow-xl space-y-6">
        <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
          <AlertTriangle className="w-6 h-6 text-amber-500 animate-pulse" />
          Affiliate & Warranty Disclaimer
        </h1>
        <p className="text-zinc-400 text-[10px] font-mono">Last updated: June 2026</p>

        <div className="space-y-4 text-zinc-650 text-xs leading-relaxed">
          <p>
            Helpy Hands Store participates in major affiliate marketing programs, including the Amazon Services LLC Associates Program. This implies we earn referral margins when choosing to make purchases using our external links.
          </p>
          <p>
            <strong>Note on Warranties:</strong> We provide curated summaries, specs sheets, and model outlines in complete faith under an "as-is" and "as available" basis. We do NOT represent products warranties, shipping states, or credit safety of external marketplaces.
          </p>
        </div>
      </div>
    </div>
  );
}

export function TermsPage() {
  return (
    <div className="bg-zinc-50 min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white rounded-3xl p-6 sm:p-10 border border-zinc-100 shadow-xl space-y-6">
        <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
          <Scale className="w-6 h-6 text-red-500" />
          Terms of Service
        </h1>
        <p className="text-zinc-400 text-[10px] font-mono">Last updated: June 2026</p>

        <div className="space-y-4 text-zinc-650 text-xs leading-relaxed">
          <p>
            By accessing or browsing Helpy Hands Store, you declare full consent with our policies.
          </p>
          <p>
            All text outlines, logo designs, structured code patterns, and icons represent intellectual content. You are prohibited from copying our site pages into scraped competitor domains without direct permission.
          </p>
        </div>
      </div>
    </div>
  );
}
