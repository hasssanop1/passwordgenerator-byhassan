import { useState, useCallback, useEffect } from "react";
import "./App.css";

function App() {
  const [length, setLength] = useState(14);
  const [includeUppercase, setIncludeUppercase] = useState(true);
  const [includeLowercase, setIncludeLowercase] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(false);
  const [password, setPassword] = useState("");
  const [copied, setCopied] = useState(false);

  // Auto-generate password when options change
  useEffect(() => {
    generatePassword();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [length, includeUppercase, includeLowercase, includeNumbers, includeSymbols]);

  const generatePassword = useCallback(() => {
    let pass = "";
    let chars = "";

    if (includeUppercase) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (includeLowercase) chars += "abcdefghijklmnopqrstuvwxyz";
    if (includeNumbers) chars += "0123456789";
    if (includeSymbols) chars += "!@#$%^&*()-+=_<>?/";

    if (!chars) {
      setPassword("");
      return;
    }

    // Use crypto API for better randomness if available, else fallback to Math.random
    if (window.crypto && window.crypto.getRandomValues) {
      const randomValues = new Uint32Array(length);
      window.crypto.getRandomValues(randomValues);
      for (let i = 0; i < length; i++) {
        pass += chars[randomValues[i] % chars.length];
      }
    } else {
      for (let i = 0; i < length; i++) {
        pass += chars[Math.floor(Math.random() * chars.length)];
      }
    }

    setPassword(pass);
    setCopied(false);
  }, [length, includeUppercase, includeLowercase, includeNumbers, includeSymbols]);

  const copyPasswordToClipboard = async () => {
    if (!password) return;
    try {
      await navigator.clipboard.writeText(password);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Copy failed:", err);
    }
  };

  // Calculate password strength
  const getStrength = () => {
    let score = 0;
    if (!password) return { label: "None", color: "bg-neutral-700", bars: 0 };
    if (includeUppercase) score += 1;
    if (includeLowercase) score += 1;
    if (includeNumbers) score += 1;
    if (includeSymbols) score += 1;

    if (length > 12) score += 1;
    if (length > 16) score += 1;

    if (score <= 2) return { label: "Weak", color: "bg-red-500", bars: 1 };
    if (score <= 4) return { label: "Fair", color: "bg-yellow-500", bars: 2 };
    if (score >= 5) return { label: "Strong", color: "bg-emerald-500", bars: 3 };
  };

  const strength = getStrength();

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center p-4 font-sans text-neutral-200">
      <div className="w-full max-w-md bg-[#141414] border border-neutral-800 rounded-2xl shadow-2xl overflow-hidden">
        
        {/* Header section */}
        <div className="p-6 pb-4 border-b border-neutral-800">
          <h1 className="text-xl font-semibold text-white tracking-tight">
            Generate Password
          </h1>
          <p className="text-sm text-neutral-400 mt-1">
            Create a highly secure, random password.
          </p>
        </div>

        <div className="p-6 space-y-6">
          {/* Password Output Field */}
          <div className="relative group">
            <div className="absolute inset-y-0 right-2 flex items-center gap-1">
              <button
                onClick={generatePassword}
                className="p-2 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors"
                title="Regenerate"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                  <path d="M3 3v5h5" />
                  <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
                  <path d="M16 21v-5h5" />
                </svg>
              </button>
              <button
                onClick={copyPasswordToClipboard}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg font-medium text-sm transition-all ${
                  copied 
                    ? "bg-emerald-500/10 text-emerald-400" 
                    : "bg-indigo-600 text-white hover:bg-indigo-500 shadow-sm"
                }`}
              >
                {copied ? (
                  <>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
            
            <input
              type="text"
              value={password || "Select an option..."}
              readOnly
              className={`w-full bg-[#0F0F0F] border ${password ? 'border-neutral-700' : 'border-red-900/50 text-red-500'} rounded-xl py-4 pl-4 pr-32 text-lg font-mono tracking-wider focus:outline-none focus:border-indigo-500 transition-colors`}
            />
          </div>

          {/* Strength Meter */}
          <div className="flex items-center justify-between px-1">
            <span className="text-sm font-medium text-neutral-400">Strength</span>
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold uppercase tracking-wider mr-2">{strength.label}</span>
              <div className="flex gap-1">
                {[1, 2, 3].map((bar) => (
                  <div 
                    key={bar} 
                    className={`h-1.5 w-6 rounded-full transition-all duration-300 ${
                      bar <= strength.bars ? strength.color : "bg-neutral-800"
                    }`} 
                  />
                ))}
              </div>
            </div>
          </div>

          <hr className="border-neutral-800" />

          {/* Length Slider */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <label className="text-sm font-medium">Password Length</label>
              <span className="text-xl font-semibold text-indigo-400">{length}</span>
            </div>
            <input
              type="range"
              min={6}
              max={32}
              value={length}
              onChange={(e) => setLength(Number(e.target.value))}
              className="w-full h-1.5 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
          </div>

          {/* Toggles */}
          <div className="space-y-1">
            <Toggle label="Include Uppercase" checked={includeUppercase} onChange={setIncludeUppercase} />
            <Toggle label="Include Lowercase" checked={includeLowercase} onChange={setIncludeLowercase} />
            <Toggle label="Include Numbers" checked={includeNumbers} onChange={setIncludeNumbers} />
            <Toggle label="Include Symbols" checked={includeSymbols} onChange={setIncludeSymbols} />
          </div>
        </div>
      </div>
    </div>
  );
}

// Custom iOS-style Toggle Component
const Toggle = ({ checked, onChange, label }) => (
  <div className="flex items-center justify-between py-2.5">
    <span className="text-sm font-medium text-neutral-300">{label}</span>
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors duration-300 ease-in-out focus:outline-none ${
        checked ? 'bg-indigo-600' : 'bg-neutral-700'
      }`}
    >
      <span
        className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition duration-300 ease-in-out ${
          checked ? 'translate-x-4.5' : 'translate-x-1'
        } ${checked ? 'ml-[3px]' : ''}`} 
      />
    </button>
  </div>
);

export default App;