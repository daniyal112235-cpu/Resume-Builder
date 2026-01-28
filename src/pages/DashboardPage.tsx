import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../store/useAuthStore';
import { 
  FileText, Download, Edit, Trash2, 
  User, Calendar, Award, LogOut,
  Plus, Sparkles, Settings
} from 'lucide-react';

export const DashboardPage: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // Mock saved resumes
  const savedResumes = [
    { id: 1, name: 'Software Engineer Resume', lastEdited: '2 days ago', isPremium: true },
    { id: 2, name: 'Product Manager Resume', lastEdited: '1 week ago', isPremium: false },
    { id: 3, name: 'Frontend Developer Resume', lastEdited: '3 weeks ago', isPremium: false },
  ];

  const savedCoverLetters = [
    { id: 1, name: 'Tech Company Cover Letter', lastEdited: '1 day ago' },
    { id: 2, name: 'Startup Cover Letter', lastEdited: '5 days ago' },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-slate-900 mb-2">Dashboard</h1>
              <p className="text-slate-600">Welcome back, {user?.firstName}!</p>
            </div>
            
            <div className="flex items-center gap-4">
              {!user?.isPremium && (
                <Link 
                  to="/pricing" 
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-lg font-bold hover:opacity-90 transition-opacity"
                >
                  <Sparkles size={18} /> Upgrade to Premium
                </Link>
              )}
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 text-slate-600 hover:text-slate-900 font-medium"
              >
                <LogOut size={18} /> Log out
              </button>
            </div>
          </div>
          
          {/* Stats */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-blue-900">{savedResumes.length}</div>
                  <div className="text-sm font-medium text-blue-700">Saved Resumes</div>
                </div>
                <div className="p-3 bg-blue-100 rounded-lg">
                  <FileText className="text-blue-600" size={24} />
                </div>
              </div>
            </div>
            
            <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-slate-900">{savedCoverLetters.length}</div>
                  <div className="text-sm font-medium text-slate-700">Cover Letters</div>
                </div>
                <div className="p-3 bg-slate-100 rounded-lg">
                  <FileText className="text-slate-600" size={24} />
                </div>
              </div>
            </div>
            
            <div className={`p-6 rounded-xl border ${user?.isPremium ? 'bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-100' : 'bg-slate-50 border-slate-200'}`}>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-slate-900">
                    {user?.isPremium ? 'Premium' : 'Free'}
                  </div>
                  <div className="text-sm font-medium text-slate-700">Account Type</div>
                </div>
                <div className={`p-3 rounded-lg ${user?.isPremium ? 'bg-yellow-100' : 'bg-slate-100'}`}>
                  <Award className={user?.isPremium ? 'text-yellow-600' : 'text-slate-600'} size={24} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Saved Resumes */}
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-slate-900">Your Resumes</h2>
              <Link 
                to="/builder" 
                className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                <Plus size={18} /> New Resume
              </Link>
            </div>
            
            <div className="space-y-4">
              {savedResumes.map((resume) => (
                <div key={resume.id} className="flex items-center justify-between p-4 border border-slate-100 rounded-lg hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-slate-100 rounded-lg">
                      <FileText size={20} className="text-slate-600" />
                    </div>
                    <div>
                      <div className="font-medium text-slate-900 flex items-center gap-2">
                        {resume.name}
                        {resume.isPremium && (
                          <span className="px-2 py-0.5 bg-yellow-100 text-yellow-800 text-xs font-bold rounded-full">Premium</span>
                        )}
                      </div>
                      <div className="text-sm text-slate-500 flex items-center gap-1">
                        <Calendar size={12} /> Last edited {resume.lastEdited}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Link 
                      to="/builder" 
                      className="p-2 text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      title="Edit"
                    >
                      <Edit size={18} />
                    </Link>
                    <button 
                      className="p-2 text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="Download"
                    >
                      <Download size={18} />
                    </button>
                    <button 
                      className="p-2 text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="Delete"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))}
              
              {savedResumes.length === 0 && (
                <div className="text-center py-8">
                  <FileText className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                  <p className="text-slate-600 mb-4">No resumes yet</p>
                  <Link 
                    to="/builder" 
                    className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                  >
                    <Plus size={18} /> Create Your First Resume
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Saved Cover Letters */}
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-slate-900">Cover Letters</h2>
              <Link 
                to="/cover-letter-builder" 
                className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                <Plus size={18} /> New Cover Letter
              </Link>
            </div>
            
            <div className="space-y-4">
              {savedCoverLetters.map((letter) => (
                <div key={letter.id} className="flex items-center justify-between p-4 border border-slate-100 rounded-lg hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-slate-100 rounded-lg">
                      <FileText size={20} className="text-slate-600" />
                    </div>
                    <div>
                      <div className="font-medium text-slate-900">{letter.name}</div>
                      <div className="text-sm text-slate-500 flex items-center gap-1">
                        <Calendar size={12} /> Last edited {letter.lastEdited}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Link 
                      to="/cover-letter-builder" 
                      className="p-2 text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      title="Edit"
                    >
                      <Edit size={18} />
                    </Link>
                    <button 
                      className="p-2 text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="Download"
                    >
                      <Download size={18} />
                    </button>
                  </div>
                </div>
              ))}
              
              {savedCoverLetters.length === 0 && (
                <div className="text-center py-8">
                  <FileText className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                  <p className="text-slate-600 mb-4">No cover letters yet</p>
                  <Link 
                    to="/cover-letter-builder" 
                    className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                  >
                    <Plus size={18} /> Create Your First Cover Letter
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Account Info */}
        <div className="mt-8 bg-white rounded-xl border border-slate-200 p-6">
          <h2 className="text-xl font-bold text-slate-900 mb-6">Account Information</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-sm font-medium text-slate-500 mb-4">Personal Details</h3>
              <div className="space-y-3">
                <div>
                  <div className="text-xs text-slate-500">Full Name</div>
                  <div className="font-medium text-slate-900">
                    {user?.firstName} {user?.lastName}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">Email Address</div>
                  <div className="font-medium text-slate-900">{user?.email}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">Account Type</div>
                  <div className="font-medium text-slate-900 flex items-center gap-2">
                    {user?.isPremium ? 'Premium' : 'Free'}
                    {!user?.isPremium && (
                      <Link to="/pricing" className="text-blue-600 text-sm hover:underline">
                        Upgrade
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-sm font-medium text-slate-500 mb-4">Account Actions</h3>
              <div className="space-y-3">
                <button className="w-full flex items-center justify-between p-3 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors text-left">
                  <span className="font-medium text-slate-900">Manage Subscription</span>
                  <Settings size={18} className="text-slate-400" />
                </button>
                <button className="w-full flex items-center justify-between p-3 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors text-left">
                  <span className="font-medium text-slate-900">Download All Data</span>
                  <Download size={18} className="text-slate-400" />
                </button>
                <button className="w-full flex items-center justify-between p-3 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors text-left">
                  <span className="font-medium text-slate-900">Help & Support</span>
                  <FileText size={18} className="text-slate-400" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};