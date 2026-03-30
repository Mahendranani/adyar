"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { LogIn, Eye, EyeOff, ShieldCheck } from "lucide-react";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = (e) => {
    e.preventDefault();
    if (username === "trustee" && password === "temple123") {
      localStorage.setItem("templeAuth", "true");
      router.push("/committee-dashboard/dashboard");
    } else {
      setError("Invalid credentials. Please try again.");
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center overflow-hidden bg-[var(--color-light-cream)]">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-1/3 bg-gradient-to-b from-[var(--color-saffron)]/10 to-transparent pointer-events-none"></div>
      <div className="absolute -left-32 -bottom-32 w-96 h-96 opacity-10 pointer-events-none rotate-45 scale-150">
        <Image src="/images/footer/flower.png" alt="" fill className="object-contain" />
      </div>

      <div className="relative z-10 w-full max-w-md p-8 md:p-10 bg-white rounded-3xl shadow-[0_20px_60px_-15px_rgba(234,88,12,0.15)] border border-[var(--color-saffron)]/10">
        <div className="flex flex-col items-center justify-center mb-8">
          <div className="w-24 h-24 mb-6 relative">
             <Image src="/images/logo/hanumanlogo.webp" alt="Temple Logo" fill className="object-contain drop-shadow-md" />
          </div>
          <h1 className="text-2xl md:text-3xl font-serif font-bold text-center text-[var(--color-saffron)] mb-2">
            Trustee Portal
          </h1>
          <p className="text-gray-500 text-center text-sm font-medium">Secured Access - Adyar Sri Veeranjaneya Swamy Temple</p>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm font-medium flex items-center gap-2 animate-zoom-in">
            <span className="shrink-0">⚠️</span> {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-gray-700 ml-1">Username</label>
            <div className="relative group">
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full pl-4 pr-10 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[var(--color-saffron)]/50 focus:border-[var(--color-saffron)] outline-none transition-all group-hover:border-gray-300"
                placeholder="Enter username"
                required
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-gray-700 ml-1">Password</label>
            <div className="relative group">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-4 pr-12 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[var(--color-saffron)]/50 focus:border-[var(--color-saffron)] outline-none transition-all group-hover:border-gray-300"
                placeholder="Enter password"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[var(--color-saffron)] transition-colors p-1"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full mt-2 bg-gradient-to-r from-[var(--color-saffron)] to-[var(--color-saffron-light)] text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:shadow-[0_10px_20px_-10px_rgba(234,88,12,0.4)] hover:-translate-y-0.5 transition-all active:scale-[0.98]"
          >
            <LogIn size={20} />
            Secure Login
          </button>
        </form>
        
        <div className="mt-8 pt-6 border-t border-gray-100 flex items-center justify-center gap-2 text-xs text-gray-400 font-medium">
          <ShieldCheck size={14} className="text-green-500" />
          Data is stored locally for maximum privacy
        </div>
      </div>
    </div>
  );
}
