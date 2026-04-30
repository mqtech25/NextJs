'use client'


import React, { useState } from 'react';
import { Menu, BarChart3, X } from "lucide-react";

export default function Navbar(){
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
      <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <div className="bg-indigo-600 p-2 rounded-lg">
                <BarChart3 className="text-white w-6 h-6" />
              </div>
              <span className="text-xl font-bold tracking-tight">FinFlow</span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">Features</a>
              <a href="#pricing" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">Pricing</a>
              <button className="bg-indigo-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-indigo-700 transition-all shadow-md hover:shadow-lg active:scale-95">
                Get Started
              </button>
            </div>
  
            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-slate-600" aria-label="Toggle menu">
                {isMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>
  
        {/* Mobile Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-200 p-4 space-y-4 shadow-xl">
            <a href="#features" className="block text-base font-medium text-slate-600" onClick={() => setIsMenuOpen(false)}>Features</a>
            <a href="#pricing" className="block text-base font-medium text-slate-600" onClick={() => setIsMenuOpen(false)}>Pricing</a>
            <button className="w-full bg-indigo-600 text-white px-5 py-3 rounded-xl font-semibold">Get Started</button>
          </div>
        )}
      </nav>
    );
}