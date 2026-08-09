import React, { useState } from 'react';

interface TopNavBarProps {
  activeTab: 'home' | 'dashboard' | 'drafts' | 'templates' | 'how-it-works' | 'history';
  onNavigate: (tab: 'home' | 'dashboard' | 'drafts' | 'templates' | 'how-it-works' | 'history') => void;
  draftsCount: number;
}

export const TopNavBar: React.FC<TopNavBarProps> = ({ activeTab, onNavigate, draftsCount }) => {
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  return (
    <nav className="docked full-width sticky top-0 bg-[#0b1326]/90 backdrop-blur-md border-b border-[#464554] z-50 transition-all duration-300">
      <div className="flex justify-between items-center h-16 px-4 md:px-12 max-w-[1280px] mx-auto w-full">
        {/* Brand Logo */}
        <button
          onClick={() => onNavigate('home')}
          className="font-display text-2xl md:text-3xl font-bold text-[#c0c1ff] flex items-center gap-2 hover:opacity-90 transition-opacity text-left cursor-pointer focus:outline-none"
        >
          <span className="material-symbols-outlined text-[#c0c1ff] text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>
            auto_awesome
          </span>
          IdeaForge AI
        </button>

        {/* Navigation Links */}
        <div className="hidden md:flex gap-8 font-code text-xs uppercase tracking-wider items-center">
          <button
            onClick={() => onNavigate('how-it-works')}
            className={`py-2 transition-colors cursor-pointer ${
              activeTab === 'how-it-works' ? 'text-[#c0c1ff] border-b-2 border-[#c0c1ff]' : 'text-[#c7c4d7] hover:text-[#c0c1ff]'
            }`}
          >
            How it works
          </button>
          
          <button
            onClick={() => onNavigate('drafts')}
            className={`py-2 transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'drafts' ? 'text-[#c0c1ff] border-b-2 border-[#c0c1ff]' : 'text-[#c7c4d7] hover:text-[#c0c1ff]'
            }`}
          >
            Drafts
            {draftsCount > 0 && (
              <span className="bg-[#4cd7f6]/20 text-[#4cd7f6] border border-[#4cd7f6]/30 text-[10px] px-1.5 py-0.5 rounded-full font-bold">
                {draftsCount}
              </span>
            )}
          </button>

          <button
            onClick={() => onNavigate('templates')}
            className={`py-2 transition-colors cursor-pointer ${
              activeTab === 'templates' ? 'text-[#c0c1ff] border-b-2 border-[#c0c1ff]' : 'text-[#c7c4d7] hover:text-[#c0c1ff]'
            }`}
          >
            Templates
          </button>

          <button
            onClick={() => onNavigate('history')}
            className={`py-2 transition-colors cursor-pointer ${
              activeTab === 'history' ? 'text-[#c0c1ff] border-b-2 border-[#c0c1ff]' : 'text-[#c7c4d7] hover:text-[#c0c1ff]'
            }`}
          >
            History
          </button>
        </div>

        {/* Right side Auth button */}
        <div className="relative">
          {isSignedIn ? (
            <div className="relative">
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center gap-2 bg-[#171f33] border border-[#334155] px-3 py-1.5 rounded hover:border-[#c0c1ff] transition-colors"
              >
                <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-[#03b5d3] to-[#c0c1ff] text-[#001f26] font-bold text-xs flex items-center justify-center">
                  IF
                </div>
                <span className="font-code text-xs text-[#dae2fd]">Creator</span>
                <span className="material-symbols-outlined text-sm text-[#908fa0]">arrow_drop_down</span>
              </button>

              {showProfileMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-[#171f33] border border-[#334155] rounded-lg shadow-xl p-2 z-50 text-xs font-code">
                  <div className="px-3 py-2 border-b border-[#2d3449] text-[#c7c4d7]">
                    <p className="font-bold text-[#dae2fd]">IdeaForge Pro</p>
                    <p className="text-[10px] opacity-75">builder@ideaforge.ai</p>
                  </div>
                  <button
                    onClick={() => { onNavigate('drafts'); setShowProfileMenu(false); }}
                    className="w-full text-left px-3 py-2 hover:bg-[#2d3449] text-[#dae2fd] rounded mt-1 transition-colors flex items-center gap-2"
                  >
                    <span className="material-symbols-outlined text-sm">folder</span> My Blueprints
                  </button>
                  <button
                    onClick={() => { setIsSignedIn(false); setShowProfileMenu(false); }}
                    className="w-full text-left px-3 py-2 hover:bg-[#2d3449] text-[#ffb4ab] rounded transition-colors flex items-center gap-2"
                  >
                    <span className="material-symbols-outlined text-sm">logout</span> Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={() => setIsSignedIn(true)}
              className="font-code text-xs font-bold text-[#c0c1ff] border border-[#c0c1ff] px-4 py-2 rounded hover:bg-[#c0c1ff] hover:text-[#1000a9] transition-all duration-200 cursor-pointer"
            >
              Sign In
            </button>
          )}
        </div>
      </div>

      {/* Mobile nav items menu */}
      <div className="md:hidden flex justify-around py-2 bg-[#131b2e] border-t border-[#2d3449] text-[11px] font-code text-[#c7c4d7]">
        <button
          onClick={() => onNavigate('home')}
          className={`py-1 ${activeTab === 'home' ? 'text-[#c0c1ff] font-bold' : ''}`}
        >
          Home
        </button>
        <button
          onClick={() => onNavigate('how-it-works')}
          className={`py-1 ${activeTab === 'how-it-works' ? 'text-[#c0c1ff] font-bold' : ''}`}
        >
          How It Works
        </button>
        <button
          onClick={() => onNavigate('drafts')}
          className={`py-1 ${activeTab === 'drafts' ? 'text-[#c0c1ff] font-bold' : ''}`}
        >
          Drafts ({draftsCount})
        </button>
        <button
          onClick={() => onNavigate('templates')}
          className={`py-1 ${activeTab === 'templates' ? 'text-[#c0c1ff] font-bold' : ''}`}
        >
          Templates
        </button>
      </div>
    </nav>
  );
};
