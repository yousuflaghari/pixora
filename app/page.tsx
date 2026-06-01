"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../context/AuthContext';
import SplashScreen from './components/SplashScreen';
import { categoriesData } from './catagories';

import Header from '@/app/components/header'; 

export default function Home() {
  const { token, logoutUser } = useAuth();
  const router = useRouter();

  const [isLoading, setIsLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("home");
  const [currentUserData, setCurrentUserData] = useState<any>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isLoading) {
      if (!token) {
        router.push('/auth');
      } else {
        const extractId = token.replace("fixora_token_", "");
        const allLocalUsers = JSON.parse(localStorage.getItem("fixora_users") || "[]");
        const matchUser = allLocalUsers.find((u: any) => String(u.id) === String(extractId));
        if (matchUser) {
          setCurrentUserData(matchUser);
        }
      }
    }
  }, [isLoading, token, router]);

  if (isLoading || !token) {
    return <SplashScreen />;
  }

  const filteredCategories = categoriesData
    .filter(cat => activeCategory === null || cat.id === activeCategory)
    .map(cat => {
      const matchingServices = cat.services.filter(service => 
        service.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      return { ...cat, matchingServices };
    })
    .filter(cat => cat.matchingServices.length > 0);

  const shouldShowResults = activeCategory !== null || searchQuery.trim() !== "";

  const handleSystemLogout = () => {
    if(confirm("Are you sure you want to log out from Fixora?")) {
      logoutUser();
      router.push('/auth');
    }
  };

  const userInitials = currentUserData?.fullName ? currentUserData.fullName.substring(0, 2) : "FX";

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#1E293B] font-sans antialiased pb-24">
      
      {/* Infinite Marquee Styles */}
      <style jsx global>{`
        @keyframes customMarquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee-infinite {
          display: flex;
          width: max-content;
          animation: customMarquee 35s linear infinite;
        }
        .animate-marquee-infinite:hover {
          animation-play-state: paused;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(4px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out forwards;
        }
      `}</style>

      {/* 🟢 ALAG FOLDER KA COMPONENT STANDALONE YAHA CALL KIYA */}
      <Header 
        userInitials={userInitials} 
        onProfileClick={() => setActiveTab("profile")} 
      />
      
      {/* MAIN VIEW CONTROLLER NODE */}
      <main className="max-w-7xl mx-auto px-4 py-6 sm:px-8 space-y-8">
        
        {/* VIEW 1: HOME VIEWS */}
        {activeTab === "home" && (
          <>
            {/* Search Panel */}
            <section className="bg-white border border-[#E2E8F0] rounded-2xl p-5 shadow-sm space-y-4 animate-fadeIn">
              <div className="flex items-center space-x-2 text-sm text-[#64748B]">
                <span className="text-[#00A896]">📍</span>
                <span className="font-semibold text-[#334155]">Your Location, Pakistan</span>
              </div>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-[#94A3B8] text-lg">🔍</span>
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for plumber, driver, caregiver..." 
                  className="w-full pl-12 pr-4 py-3.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl focus:outline-none focus:border-[#00A896] focus:bg-white text-[#1E293B] transition"
                />
              </div>
            </section>

            {/* CATEGORY CONTROLLER SECTION */}
            <section className="space-y-3 overflow-hidden">
              {activeCategory === null ? (
                <>
                  <div className="px-1">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#64748B]">Tap Slider Category to Filter Niche</h3>
                  </div>
                  <div className="w-full overflow-hidden relative py-1">
                    <div className="absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-[#F8FAFC] to-transparent z-10 pointer-events-none"></div>
                    <div className="absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-[#F8FAFC] to-transparent z-10 pointer-events-none"></div>
                    
                    <div className="animate-marquee-infinite space-x-3">
                      {categoriesData.map((cat) => (
                        <button
                          key={`slider1-${cat.id}`}
                          onClick={() => setActiveCategory(cat.id)}
                          className="px-5 py-2.5 rounded-xl font-semibold text-sm whitespace-nowrap flex items-center space-x-2 bg-white border border-[#E2E8F0] text-[#475569] hover:bg-[#F1F5F9] transition duration-200 select-none"
                        >
                          <span>{cat.icon}</span>
                          <span>{cat.title}</span>
                        </button>
                      ))}
                      {categoriesData.map((cat) => (
                        <button
                          key={`slider2-${cat.id}`}
                          onClick={() => setActiveCategory(cat.id)}
                          className="px-5 py-2.5 rounded-xl font-semibold text-sm whitespace-nowrap flex items-center space-x-2 bg-white border border-[#E2E8F0] text-[#475569] hover:bg-[#F1F5F9] transition duration-200 select-none"
                        >
                          <span>{cat.icon}</span>
                          <span>{cat.title}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              ) : (
                <div className="flex items-center justify-between bg-white border border-[#E2E8F0] rounded-xl p-3 shadow-sm animate-fadeIn">
                  <div className="flex items-center space-x-3">
                    <span className="text-xs font-bold uppercase text-[#94A3B8]">Active Filter:</span>
                    {categoriesData.filter(c => c.id === activeCategory).map(cat => (
                      <div key={cat.id} className="px-4 py-1.5 bg-[#00A896] text-white rounded-lg font-bold text-sm flex items-center space-x-2 shadow-sm">
                        <span>{cat.icon}</span>
                        <span>{cat.title}</span>
                      </div>
                    ))}
                  </div>
                  <button 
                    onClick={() => {
                      setActiveCategory(null);
                      setSearchQuery("");
                    }} 
                    className="text-xs font-bold text-[#EF4444] bg-[#FEE2E2] px-3 py-2 rounded-lg hover:bg-[#EF4444] hover:text-white transition duration-200"
                  >
                    ✕ Back to Categories
                  </button>
                </div>
              )}
            </section>

            {/* Dynamic Services List Grid */}
            <section className="space-y-8">
              {!shouldShowResults ? (
                <div className="text-center py-12 border-2 border-dashed border-[#E2E8F0] rounded-2xl bg-white">
                  <p className="text-sm font-medium text-[#94A3B8]">Select a category above or search directly to see available workers.</p>
                </div>
              ) : (
                filteredCategories.map((category) => (
                  <div key={category.id} className="space-y-4 animate-fadeIn">
                    <div className="flex items-center space-x-3 pb-2 border-b border-[#E2E8F0]/60">
                      <span className="text-xl bg-[#E6F6F4] text-[#00A896] p-2 rounded-xl">{category.icon}</span>
                      <div>
                        <h2 className="text-lg font-bold text-[#1E293B]">{category.title}</h2>
                        <p className="text-xs text-[#64748B]">Verified live contractors near you</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {category.matchingServices.map((service, index) => (
                        <div 
                          key={index} 
                          className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden cursor-pointer hover:shadow-md hover:border-[#00A896]/40 transition group flex h-36 relative"
                        >
                          <div className="w-1/3 h-full relative bg-[#F1F5F9] shrink-0 overflow-hidden border-r border-[#F1F5F9]">
                            <img 
                              src={service.image} 
                              alt={service.name}
                              loading="lazy"
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                            <div className="absolute bottom-2 left-2 px-1.5 py-0.5 rounded bg-white/90 backdrop-blur-sm text-[9px] font-bold text-[#02C39A] flex items-center space-x-1 shadow-sm">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#02C39A] animate-pulse"></span>
                              <span>Verified</span>
                            </div>
                          </div>

                          <div className="w-2/3 p-4 flex flex-col justify-between bg-white">
                            <div>
                              <span className="block font-bold text-base text-[#1E293B] group-hover:text-[#00A896] transition line-clamp-2">
                                {service.name}
                              </span>
                              <span className="text-[11px] text-[#94A3B8] font-medium block mt-1">Premium Handyman Service</span>
                            </div>
                            
                            <div className="flex justify-between items-center mt-2 pt-2 border-t border-[#F1F5F9]">
                              <span className="text-xs font-bold text-[#FFB703]">★ 4.9</span>
                              <span className="text-[#00A896] text-xs font-bold bg-[#E6F6F4] px-3 py-1.5 rounded-lg group-hover:bg-[#00A896] group-hover:text-white transition shadow-sm">
                                Book Now
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))
              )}
              
              {shouldShowResults && filteredCategories.length === 0 && (
                <div className="text-center py-12 bg-white rounded-2xl border border-[#E2E8F0]">
                  <p className="text-[#64748B] font-medium">No services found matching "{searchQuery}"</p>
                </div>
              )}
            </section>
          </>
        )}

        {/* VIEW 2: BOOKINGS */}
        {activeTab === "bookings" && (
          <section className="bg-white border border-[#E2E8F0] p-8 rounded-2xl text-center space-y-4 animate-fadeIn shadow-sm">
            <span className="text-4xl block">📋</span>
            <h2 className="text-xl font-bold text-[#1E293B]">Your Job Bookings</h2>
            <p className="text-sm text-[#64748B] max-w-sm mx-auto">Currently, you don't have active contractor contracts. Book any worker from the home screen grid list layout.</p>
            <button onClick={() => setActiveTab("home")} className="bg-[#00A896] text-white font-bold text-xs px-6 py-3 rounded-xl shadow-sm">
              Explore Live Services
            </button>
          </section>
        )}

        {/* VIEW 3: PROFILE */}
        {activeTab === "profile" && (
          <section className="max-w-2xl mx-auto bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden shadow-sm animate-fadeIn">
            <div className="bg-[#00A896] p-6 text-white text-center space-y-2">
              <div className="w-16 h-16 bg-white/20 rounded-full border border-white/40 flex items-center justify-center font-black text-2xl mx-auto uppercase">
                {userInitials}
              </div>
              <h2 className="text-xl font-bold tracking-tight">{currentUserData?.fullName || "Fixora User"}</h2>
              <p className="text-xs text-white/80 font-medium">Verified Client Account Node</p>
            </div>
            
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4 border-b border-[#F1F5F9] pb-4">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-[#94A3B8] block">Registered Email</span>
                  <span className="text-sm font-semibold text-[#334155] break-all">{currentUserData?.email || "N/A"}</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-[#94A3B8] block">Phone Number</span>
                  <span className="text-sm font-semibold text-[#334155]">+92 {currentUserData?.phone || "N/A"}</span>
                </div>
              </div>

              <div className="flex flex-col space-y-2">
                <button 
                  onClick={handleSystemLogout} 
                  className="w-full text-center py-3.5 bg-red-50 text-red-600 border border-red-100 rounded-xl font-bold text-xs hover:bg-red-600 hover:text-white transition duration-200"
                >
                  🛑 SECURE SYSTEM LOGOUT
                </button>
              </div>
            </div>
          </section>
        )}

      </main>

      {/* Navigation Mobile Tab Bar */}
      <nav className="fixed bottom-0 inset-x-0 bg-white/95 backdrop-blur-md border-t border-[#E2E8F0] py-3 px-6 flex justify-around text-[#64748B] z-50 shadow-lg">
        <button 
          onClick={() => setActiveTab("home")} 
          style={{ color: activeTab === "home" ? "#00A896" : "#64748B" }} 
          className="flex flex-col items-center transition"
        >
          <span className="text-xl">🏠</span>
          <span className="text-[10px] mt-1 font-bold uppercase tracking-wider">Home</span>
        </button>
        
        <button 
          onClick={() => setActiveTab("bookings")} 
          style={{ color: activeTab === "bookings" ? "#00A896" : "#64748B" }} 
          className="flex flex-col items-center transition"
        >
          <span className="text-xl">📋</span>
          <span className="text-[10px] mt-1 font-bold uppercase tracking-wider">Bookings</span>
        </button>
        
        <button 
          onClick={() => setActiveTab("profile")} 
          style={{ color: activeTab === "profile" ? "#00A896" : "#64748B" }} 
          className="flex flex-col items-center transition"
        >
          <span className="text-xl">👤</span>
          <span className="text-[10px] mt-1 font-bold uppercase tracking-wider">Profile</span>
        </button>
      </nav>
    </div>
  );
}