
import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FileText, Facebook, Twitter, Instagram, Linkedin, 
  Mail, Phone, MapPin, ExternalLink, Globe, ChevronRight 
} from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300 pt-20 pb-10 mt-auto border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-6">
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-2 rounded-xl shadow-lg shadow-blue-900/20 group-hover:scale-105 transition-transform duration-300">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-xl font-black tracking-tight text-white">
                  Resume.io
                </span>
                <span className="text-[10px] font-bold text-blue-500 uppercase tracking-widest mt-0.5">Professional</span>
              </div>
            </Link>
            <p className="text-slate-400 max-w-sm leading-relaxed">
              Elevate your career with our professional resume builder. Join millions of job seekers who have landed their dream jobs using our field-tested templates and expert career advice.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="p-2.5 bg-slate-800 hover:bg-blue-600 hover:text-white rounded-lg transition-all duration-300">
                <Linkedin size={18} />
              </a>
              <a href="#" className="p-2.5 bg-slate-800 hover:bg-blue-600 hover:text-white rounded-lg transition-all duration-300">
                <Twitter size={18} />
              </a>
              <a href="#" className="p-2.5 bg-slate-800 hover:bg-blue-600 hover:text-white rounded-lg transition-all duration-300">
                <Facebook size={18} />
              </a>
              <a href="#" className="p-2.5 bg-slate-800 hover:bg-blue-600 hover:text-white rounded-lg transition-all duration-300">
                <Instagram size={18} />
              </a>
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Product</h4>
            <ul className="space-y-4 text-sm">
              <li><Link to="/builder" className="hover:text-blue-500 transition-colors flex items-center gap-2 group"><ChevronRight size={14} className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" /> Resume Builder</Link></li>
              <li><Link to="/templates" className="hover:text-blue-500 transition-colors flex items-center gap-2 group"><ChevronRight size={14} className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" /> Resume Templates</Link></li>
              <li><Link to="/cover-letters" className="hover:text-blue-500 transition-colors flex items-center gap-2 group"><ChevronRight size={14} className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" /> Cover Letter Builder</Link></li>
              <li><Link to="/pricing" className="hover:text-blue-500 transition-colors flex items-center gap-2 group"><ChevronRight size={14} className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" /> Pricing</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Resources</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-blue-500 transition-colors flex items-center gap-2 group"><ChevronRight size={14} className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" /> Career Blog</a></li>
              <li><a href="#" className="hover:text-blue-500 transition-colors flex items-center gap-2 group"><ChevronRight size={14} className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" /> Resume Examples</a></li>
              <li><a href="#" className="hover:text-blue-500 transition-colors flex items-center gap-2 group"><ChevronRight size={14} className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" /> Interview Preparation</a></li>
              <li><a href="#" className="hover:text-blue-500 transition-colors flex items-center gap-2 group"><ChevronRight size={14} className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" /> Success Stories</a></li>
            </ul>
          </div>

          {/* Support Column */}
          <div>
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Support</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-blue-500 transition-colors flex items-center gap-2 group"><ChevronRight size={14} className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" /> Help Center</a></li>
              <li><a href="#" className="hover:text-blue-500 transition-colors flex items-center gap-2 group"><ChevronRight size={14} className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" /> Contact Us</a></li>
              <li><a href="#" className="hover:text-blue-500 transition-colors flex items-center gap-2 group"><ChevronRight size={14} className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" /> Terms of Service</a></li>
              <li><a href="#" className="hover:text-blue-500 transition-colors flex items-center gap-2 group"><ChevronRight size={14} className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" /> Privacy Policy</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-6 text-xs text-slate-500">
            <span>&copy; {currentYear} Resume.io Clone. All rights reserved.</span>
            <div className="hidden sm:flex items-center gap-2">
              <Globe size={14} />
              <span>United States (English)</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
             <div className="flex items-center gap-2 px-3 py-1 bg-slate-800 rounded-full border border-slate-700 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
               <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
               System Status: Operational
             </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
