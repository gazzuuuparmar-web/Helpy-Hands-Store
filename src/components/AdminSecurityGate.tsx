import React, { useState, useEffect } from "react";
import { ShieldAlert, Key, Eye, EyeOff, Lock, CheckCircle, Info, Sparkles, UserCheck } from "lucide-react";

interface AdminSecurityGateProps {
  onUnlock: () => void;
  onCancel: () => void;
}

export default function AdminSecurityGate({ onUnlock, onCancel }: AdminSecurityGateProps) {
  const [pin, setPin] = useState("");
  const [storedPin, setStoredPin] = useState<string | null>(null);
  const [isRegistering, setIsRegistering] = useState(false);
  
  // Registration states
  const [newPin, setNewPin] = useState("");
  const [confirmPin, setConfirmPin] = useState("");
  
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    const existing = localStorage.getItem("helpyhand_creator_pin");
    if (existing) {
      setStoredPin(existing);
      setIsRegistering(false);
    } else {
      // First-time load: invite user to create their private key
      setIsRegistering(true);
    }
  }, []);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!storedPin) {
      setError("No security passkey set. Please configure a passkey first.");
      return;
    }

    if (pin === storedPin) {
      setSuccessMsg("Access Granted!");
      // Briefly show animation then unlock
      setTimeout(() => {
        onUnlock();
      }, 800);
    } else {
      setError("Incorrect Passcode. Access Denied.");
      setPin("");
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!newPin.trim()) {
      setError("Security passkey cannot be empty.");
      return;
    }

    if (newPin.length < 4) {
      setError("Security passkey must be at least 4 characters long.");
      return;
    }

    if (newPin !== confirmPin) {
      setError("Passcodes do not match. Please verify.");
      return;
    }

    localStorage.setItem("helpyhand_creator_pin", newPin);
    setStoredPin(newPin);
    setIsRegistering(false);
    setSuccessMsg("Security Passkey successfully created!");
    setPin(newPin);
    
    // Auto-unlock on registration
    setTimeout(() => {
      onUnlock();
    }, 1000);
  };

  return (
    <div className="bg-zinc-50 min-h-[85vh] py-16 px-4 flex items-center justify-center font-sans">
      <div className="max-w-md w-full bg-white rounded-3xl border border-zinc-150/80 shadow-xl overflow-hidden relative">
        <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-red-500 via-purple-600 to-red-500" />
        
        <div className="p-8 space-y-6 text-center">
          
          {/* Lock Icon Banner */}
          <div className="mx-auto w-16 h-16 rounded-2xl bg-zinc-50 border border-zinc-100 flex items-center justify-center shadow-inner relative">
            {isRegistering ? (
              <ShieldAlert className="w-8 h-8 text-purple-600 animate-pulse" />
            ) : (
              <Lock className="w-8 h-8 text-red-500" />
            )}
            <div className="absolute -bottom-1.5 -right-1.5 bg-slate-900 border-2 border-white rounded-full p-1">
              <Sparkles className="w-3 h-3 text-amber-400" />
            </div>
          </div>

          {/* Heading */}
          <div className="space-y-2">
            <h2 className="text-xl font-black text-slate-900 tracking-tight">
              {isRegistering ? "Secure Your Creator Panel" : "Creator Panel Security Gate"}
            </h2>
            <p className="text-xs text-zinc-500 max-w-sm mx-auto leading-relaxed">
              {isRegistering 
                ? "This appears to be your first time accessing the Admin panel. Establish a private security passcode below to protect your settings."
                : "Authorized Admin check. Please key in your secret credentials to unleash outbound catalog editing power."}
            </p>
          </div>

          {/* Error and Success Badges */}
          {error && (
            <div className="bg-red-50 border border-red-100 text-red-600 px-4 py-2.5 rounded-xl text-xs font-semibold leading-normal animate-scaleUp">
              {error}
            </div>
          )}

          {successMsg && (
            <div className="bg-emerald-50 border border-emerald-100 text-emerald-600 px-4 py-2.5 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 animate-scaleUp">
              <CheckCircle className="w-4 h-4 text-emerald-500" />
              {successMsg}
            </div>
          )}

          {/* Form */}
          {isRegistering ? (
            <form onSubmit={handleRegister} className="space-y-4 text-left">
              <div className="space-y-1">
                <label className="text-[9px] uppercase font-bold text-zinc-400 font-mono tracking-wider block">
                  Define New Secret Passcode
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={newPin}
                    onChange={(e) => {
                      setNewPin(e.target.value);
                      setError("");
                    }}
                    placeholder="Enter at least 4 digits or chars"
                    className="w-full bg-zinc-50 border border-zinc-200 text-xs p-3.5 pl-10 rounded-xl outline-none focus:border-red-500 font-mono text-zinc-800"
                  />
                  <Key className="w-4 h-4 text-zinc-400 absolute left-3.5 top-3.5" />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-3 text-zinc-400 hover:text-zinc-650 cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[9px] uppercase font-bold text-zinc-400 font-mono tracking-wider block">
                  Confirm Security Passcode
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={confirmPin}
                    onChange={(e) => {
                      setConfirmPin(e.target.value);
                      setError("");
                    }}
                    placeholder="Re-type your secret passkey"
                    className="w-full bg-zinc-50 border border-zinc-200 text-xs p-3.5 pl-10 rounded-xl outline-none focus:border-red-500 font-mono text-zinc-800"
                  />
                  <UserCheck className="w-4 h-4 text-zinc-400 absolute left-3.5 top-3.5" />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold py-3 rounded-xl uppercase tracking-wider transition-all shadow-md mt-4 cursor-pointer"
              >
                Assemble Security Passcode
              </button>
            </form>
          ) : (
            <form onSubmit={handleUnlock} className="space-y-4 text-left">
              <div className="space-y-1">
                <label className="text-[9px] uppercase font-bold text-zinc-400 font-mono tracking-wider block">
                  Enter Secret Admin Passcode
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    autoFocus
                    value={pin}
                    onChange={(e) => {
                      setPin(e.target.value);
                      setError("");
                    }}
                    placeholder="Type your security passcode"
                    className="w-full bg-zinc-50 border border-zinc-200 text-xs p-3.5 pl-10 pr-10 rounded-xl outline-none focus:border-red-500 font-mono text-zinc-800"
                  />
                  <Key className="w-4 h-4 text-zinc-400 absolute left-3.5 top-3.5" />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-3.5 text-zinc-400 hover:text-zinc-650 cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-red-500 hover:bg-red-600 text-white text-xs font-bold py-3 rounded-xl uppercase tracking-wider transition-all shadow-md mt-2 cursor-pointer"
              >
                Authorize & Unlock Panel
              </button>
            </form>
          )}

          {/* Cancel button & Reset mechanism */}
          <div className="pt-2 flex flex-col items-center gap-2">
            <button
              onClick={onCancel}
              className="text-xs text-zinc-400 hover:text-zinc-650 underline font-mono cursor-pointer"
            >
              Cancel, Return to Deals Page
            </button>
            
            <button
              type="button"
              onClick={() => {
                if (window.confirm("Would you like to clear the stored admin passcode and register a new one?")) {
                  localStorage.removeItem("helpyhand_creator_pin");
                  setStoredPin(null);
                  setIsRegistering(true);
                  setPin("");
                  setNewPin("");
                  setConfirmPin("");
                  setError("");
                  setSuccessMsg("Security configuration cleared. Please define a new passcode.");
                }
              }}
              className="text-[10px] text-zinc-400 hover:text-zinc-500 hover:underline font-mono cursor-pointer"
            >
              Forgot/Reset Passcode PIN
            </button>
          </div>

          <div className="pt-4 border-t border-zinc-100 flex items-center justify-center gap-2 text-[10px] text-zinc-400">
            <Info className="w-3.5 h-3.5" />
            <span>Secured locally. Data never exits your cache.</span>
          </div>

        </div>
      </div>
    </div>
  );
}
