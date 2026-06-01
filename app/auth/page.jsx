"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../context/AuthContext';

export default function AuthPage() {
  const { loginUser } = useAuth();
  const router = useRouter();

  // Lifecycle Interface Management Modes: 'login' | 'signup' | 'forgot' | 'otp-verify'
  const [viewMode, setViewMode] = useState("login");
  
  // Data State Handlers
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [otpCode, setOtpCode] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const handleSubmitProcess = (e) => {
    e.preventDefault();

    if (viewMode === "login") {
      // Backend JWT payload authentication mockup execution link
      loginUser("fixora_authenticated_secure_jwt_payload_token");
      router.push("/"); // Direct Home navigation (Jo aapka main app/page.js code load karega)
    } 
    else if (viewMode === "signup") {
      alert(`Account execution registered for: ${email}\nPhone: ${phone}`);
      setViewMode("login"); // Switching interface back to security node
    } 
    else if (viewMode === "forgot") {
      alert(`Verification code token system dispatched to mobile endpoint: ${phone}`);
      setViewMode("otp-verify"); // Redirecting user into dynamic authorization loop
    } 
    else if (viewMode === "otp-verify") {
      alert("Verification clearance confirmed! Your new password has been successfully written.");
      setViewMode("login");
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#F8FAFC] px-4 font-sans antialiased">
      <div className="bg-white border border-[#E2E8F0] p-8 rounded-2xl shadow-sm max-w-md w-full space-y-6">
        
        {/* Brand System Label Layer */}
        <div className="text-center space-y-1">
          <h1 className="text-3xl font-black tracking-tight text-[#00A896]">FIXORA</h1>
          <p className="text-[11px] text-[#64748B] font-bold tracking-wide uppercase">
            {viewMode === "login" && "Welcome Back"}
            {viewMode === "signup" && "Create New Account"}
            {viewMode === "forgot" && "Reset Password Node"}
            {viewMode === "otp-verify" && "Authentication Token Gate"}
          </p>
        </div>

        {/* Dynamic Form Controller */}
        <form onSubmit={handleSubmitProcess} className="space-y-4">
          
          {/* Email / Password Scope Block */}
          {(viewMode === "login" || viewMode === "signup") && (
            <>
              <div className="space-y-1">
                <label className="text-xs font-bold uppercase tracking-wider text-[#475569]">Email Address</label>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com" 
                  required 
                  className="w-full pl-4 pr-4 py-3 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl focus:outline-none focus:border-[#00A896] text-[#1E293B] font-medium transition text-sm"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold uppercase tracking-wider text-[#475569]">Password</label>
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••" 
                  required 
                  className="w-full pl-4 pr-4 py-3 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl focus:outline-none focus:border-[#00A896] text-[#1E293B] font-medium transition text-sm"
                />
              </div>
            </>
          )}

          {/* Registration & Recovery Mobile Handler Input */}
          {(viewMode === "signup" || viewMode === "forgot") && (
            <div className="space-y-1">
              <label className="text-xs font-bold uppercase tracking-wider text-[#475569]">Registered Phone Number</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-xs font-bold text-[#64748B]">🇵🇰 +92</span>
                <input 
                  type="tel" 
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="3001234567" 
                  required 
                  className="w-full pl-16 pr-4 py-3 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl focus:outline-none focus:border-[#00A896] text-[#1E293B] font-medium tracking-wide transition text-sm"
                />
              </div>
            </div>
          )}

          {/* Validation Code Fields (SMS Entrypoint View) */}
          {viewMode === "otp-verify" && (
            <div className="space-y-4">
              <div className="space-y-1 text-center">
                <label className="text-xs font-bold uppercase tracking-wider text-[#475569]">6-Digit SMS Verification OTP Code</label>
                <input 
                  type="text" 
                  maxLength={6}
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value)}
                  placeholder="0 0 0 0 0 0" 
                  required 
                  className="w-full py-3.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl focus:outline-none focus:border-[#10B981] text-[#1E293B] text-xl tracking-widest font-black text-center transition"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold uppercase tracking-wider text-[#475569]">Set New Secure Password</label>
                <input 
                  type="password" 
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Create new alphanumeric password" 
                  required 
                  className="w-full pl-4 pr-4 py-3 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl focus:outline-none focus:border-[#10B981] text-[#1E293B] font-medium transition text-sm"
                />
              </div>
            </div>
          )}

          {/* Recover Password Trigger Button Link */}
          {viewMode === "login" && (
            <div className="text-right">
              <button 
                type="button" 
                onClick={() => setViewMode("forgot")} 
                className="text-xs font-bold text-[#FFB703] hover:underline"
              >
                Forgot Password?
              </button>
            </div>
          )}

          {/* Core Master Action Button Controller */}
          <button 
            type="submit" 
            style={{ 
              backgroundColor: viewMode === "otp-verify" ? "#10B981" : "#00A896" 
            }}
            className="w-full text-white py-3.5 rounded-xl font-bold text-sm tracking-wide shadow-sm transition hover:opacity-95 transform active:scale-[0.99]"
          >
            {viewMode === "login" && "LOGIN INTO SYSTEM"}
            {viewMode === "signup" && "PROCEED REGISTER ACCOUNT"}
            {viewMode === "forgot" && "GENERATE OTP RECOVERY CODE"}
            {viewMode === "otp-verify" && "CONFIRM & CHANGE PASSWORD"}
          </button>
        </form>

        {/* Dynamic Route Switching Footer Options */}
        <div className="text-center pt-2 border-t border-[#F1F5F9] text-xs font-medium text-[#64748B]">
          {viewMode === "login" && (
            <p>Don't have an account? <button type="button" onClick={() => setViewMode("signup")} className="text-[#00A896] font-bold hover:underline ml-1">Register Now</button></p>
          )}
          {(viewMode === "signup" || viewMode === "forgot" || viewMode === "otp-verify") && (
            <p>Already registered with us? <button type="button" onClick={() => setViewMode("login")} className="text-[#00A896] font-bold hover:underline ml-1">Login here</button></p>
          )}
        </div>

      </div>
    </div>
  );
}