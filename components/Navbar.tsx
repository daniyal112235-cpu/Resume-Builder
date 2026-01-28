import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ChevronDown, Menu, X, FileText, Layout,
  CreditCard, ChevronRight, BookOpen, Lightbulb,
  Briefcase, UserCircle, Star, Sparkles, Files,
  LogOut, User, Settings
} from 'lucide-react';
import { useAuth } from '../store/useAuthStore';

// ... (rest of the imports and NavDropdown component remains similar)

export const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout, isAuthenticated } = useAuth();

  // ... (scroll effect remains the same)

  const isActive = (path: string) => location.pathname === path;

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className={`sticky top-0 w-full transition-all duration-500 ease-in-out z-[100] ${scrolled
        ? 'bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)] py-2'
        : 'bg-white border-b border-transparent py-5'
      }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-12">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-2 rounded-xl shadow-lg shadow-blue-200 group-hover:scale-105 transition-transform duration-300">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-xl font-black tracking-tight text-slate-900">
                Resume.io
              </span>
              <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest mt-0.5">Professional</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-2 h-full">
            <Link
              to="/builder"
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${isActive('/builder') ? 'text-blue-600 bg-blue-50' : 'text-slate-600 hover:text-blue-600 hover:bg-slate-50'
                }`}
            >
              Resume Builder
            </Link>

            <Link
              to="/templates"
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${isActive('/templates') ? 'text-blue-600 bg-blue-50' : 'text-slate-600 hover:text-blue-600 hover:bg-slate-50'
                }`}
            >
              Templates
            </Link>

            <Link
              to="/cover-letters"
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${isActive('/cover-letters') ? 'text-blue-600 bg-blue-50' : 'text-slate-600 hover:text-blue-600 hover:bg-slate-50'
                }`}
            >
              Cover Letters
            </Link>

            <Link
              to="/pricing"
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${isActive('/pricing') ? 'text-blue-600 bg-blue-50' : 'text-slate-600 hover:text-blue-600 hover:bg-slate-50'
                }`}
            >
              Pricing
            </Link>
          </div>

          {/* Auth & Action Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            {isAuthenticated ? (
              <>
                <div className="relative group">
                  <button className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-slate-600 hover:text-blue-600 hover:bg-slate-50 transition-all duration-200">
                    <UserCircle size={20} />
                    {user?.firstName}
                  </button>
                  <div className="absolute right-0 top-full mt-2 w-48 bg-white border border-slate-100 shadow-xl rounded-xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                    <Link to="/dashboard" className="flex items-center gap-2 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50">
                      <User size={16} /> Dashboard
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-2 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50 w-full text-left"
                    >
                      <LogOut size={16} /> Log out
                    </button>
                  </div>
                </div>
                <Link
                  to="/builder"
                  className="relative overflow-hidden group bg-slate-900 text-white hover:bg-slate-800 font-bold px-6 py-3 rounded-xl transition-all duration-300 shadow-xl shadow-slate-200"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Create Resume <ChevronRight size={16} />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                </Link>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-slate-600 hover:text-blue-600 font-bold text-sm px-4 py-2 transition-colors duration-200"
                >
                  Log In
                </Link>
                <Link
                  to="/builder"
                  className="relative overflow-hidden group bg-slate-900 text-white hover:bg-slate-800 font-bold px-6 py-3 rounded-xl transition-all duration-300 shadow-xl shadow-slate-200"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Create Resume <ChevronRight size={16} />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2.5 rounded-xl bg-slate-50 text-slate-600 active:scale-95 transition-all duration-200 hover:bg-slate-100"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-[65px] bg-white z-[90] animate-in slide-in-from-right duration-500 overflow-y-auto pb-24 border-t border-slate-100">
          <div className="p-6 space-y-8">
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-3">Navigation</span>
              <div className="flex flex-col gap-1">
                <Link to="/builder" className="flex items-center justify-between px-3 py-4 text-lg font-bold text-slate-800 border-b border-slate-50">
                  Resume Builder <ChevronRight size={20} className="text-slate-300" />
                </Link>
                <Link to="/templates" className="flex items-center justify-between px-3 py-4 text-lg font-bold text-slate-800 border-b border-slate-50">
                  Templates <ChevronRight size={20} className="text-slate-300" />
                </Link>
                <Link to="/cover-letters" className="flex items-center justify-between px-3 py-4 text-lg font-bold text-slate-800 border-b border-slate-50">
                  Cover Letters <ChevronRight size={20} className="text-slate-300" />
                </Link>
                <Link to="/pricing" className="flex items-center justify-between px-3 py-4 text-lg font-bold text-slate-800 border-b border-slate-50">
                  Pricing <ChevronRight size={20} className="text-slate-300" />
                </Link>
              </div>
            </div>

            <div className="pt-8 flex flex-col gap-4">
              {isAuthenticated ? (
                <>
                  <Link to="/dashboard" className="flex items-center justify-center gap-2 px-3 py-4 text-lg font-bold text-slate-800 border-b border-slate-50">
                    <UserCircle size={20} /> Dashboard
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-full text-center py-4 text-slate-700 border border-slate-200 rounded-2xl font-bold hover:bg-slate-50 transition-colors"
                  >
                    Log Out
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="w-full text-center py-4 border border-slate-200 rounded-2xl font-bold text-slate-700 hover:bg-slate-50 transition-colors">
                    Log In
                  </Link>
                  <Link to="/register" className="w-full text-center py-4 border border-slate-200 rounded-2xl font-bold text-slate-700 hover:bg-slate-50 transition-colors">
                    Sign Up
                  </Link>
                </>
              )}
              <Link to="/builder" className="w-full text-center py-4 bg-blue-600 text-white rounded-2xl font-bold shadow-xl shadow-blue-100 active:scale-95 transition-all">
                Create Resume
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};