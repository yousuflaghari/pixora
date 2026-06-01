"use client";

import React from 'react';

export default function SplashScreen() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-900 text-white select-none">
      <div className="relative flex flex-col items-center justify-center space-y-8">
        
        {/* App Branding */}
        <div className="text-center space-y-2">
          <h1 className="text-5xl font-extrabold tracking-wider bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent drop-shadow-md">
            FIXORA
          </h1>
        </div>

        {/* Loading Animated Dots Circle */}
        <div className="relative w-16 h-16">
          <div className="absolute inset-0 border-4 border-t-blue-500 border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin"></div>
          <div className="absolute inset-2 border-4 border-t-cyan-400 border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin [animation-duration:1.5s] reverse"></div>
          
          {/* Moving Dots Array */}
          <div className="absolute inset-0 flex items-center justify-center animate-ping opacity-75">
            <span className="h-3 w-3 rounded-full bg-blue-400"></span>
          </div>
        </div>

        {/* Tagline */}
        <p className="text-sm tracking-widest text-slate-400 uppercase font-medium animate-pulse">
          Trusted Workers Near You
        </p>
      </div>
    </div>
  );
}