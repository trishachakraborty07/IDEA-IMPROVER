import React, { useState } from 'react';

export const Footer: React.FC = () => {
  const [modalType, setModalType] = useState<'docs' | 'status' | 'privacy' | null>(null);

  return (
    <footer className="full-width mt-auto bg-[#060e20] border-t border-[#464554]">
      {/* Footer Info Modal */}
      {modalType && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#171f33] border border-[#334155] rounded-xl p-6 max-w-lg w-full font-display">
            <div className="flex justify-between items-center mb-4 border-b border-[#2d3449] pb-2">
              <h3 className="font-bold text-lg text-[#dae2fd] uppercase font-code text-xs tracking-wider">
                {modalType === 'docs' ? 'IdeaForge Documentation' : modalType === 'status' ? 'System API Status' : 'Privacy & Security'}
              </h3>
              <button onClick={() => setModalType(null)} className="text-[#908fa0] hover:text-[#dae2fd]">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            {modalType === 'docs' && (
              <div className="space-y-3 font-code text-xs text-[#c7c4d7]">
                <p><strong className="text-[#c0c1ff]">CLI Export:</strong> Run <code className="bg-[#060e20] p-1 rounded text-[#4cd7f6]">npx ideaforge-cli export</code> to pull blueprints directly into your IDE workspace.</p>
                <p><strong className="text-[#c0c1ff]">Gemini Integration:</strong> Uses Gemini 2.5 Flash for fast multi-modal architectural inference and structured JSON outputs.</p>
                <p><strong className="text-[#c0c1ff]">Markdown Format:</strong> Export reports are strictly compatible with GitHub, Obsidian, and Notion formatters.</p>
              </div>
            )}

            {modalType === 'status' && (
              <div className="space-y-3 font-code text-xs">
                <div className="flex items-center justify-between bg-[#131b2e] p-2 rounded">
                  <span className="text-[#dae2fd]">Gemini 2.5 Flash API</span>
                  <span className="text-[#4cd7f6] font-bold">100% Operational</span>
                </div>
                <div className="flex items-center justify-between bg-[#131b2e] p-2 rounded">
                  <span className="text-[#dae2fd]">Architecture Generator</span>
                  <span className="text-[#4cd7f6] font-bold">Online (0.8s)</span>
                </div>
                <div className="flex items-center justify-between bg-[#131b2e] p-2 rounded">
                  <span className="text-[#dae2fd]">Market Viability Model</span>
                  <span className="text-[#4cd7f6] font-bold">Online</span>
                </div>
              </div>
            )}

            {modalType === 'privacy' && (
              <div className="space-y-2 font-code text-xs text-[#c7c4d7]">
                <p>IdeaForge AI processes prompts in isolated server-side runtime environments.</p>
                <p>No user concept prompts are stored or used for third-party public model training.</p>
              </div>
            )}

            <button
              onClick={() => setModalType(null)}
              className="mt-6 w-full bg-[#2d3449] hover:bg-[#31394d] text-[#dae2fd] font-code text-xs font-bold py-2 rounded"
            >
              Close
            </button>
          </div>
        </div>
      )}

      <div className="flex flex-col md:flex-row justify-between items-center py-6 px-4 md:px-12 max-w-[1280px] mx-auto w-full gap-4">
        <div className="font-code text-xs text-[#c7c4d7]">
          © 2024 IdeaForge AI. Engineered for rapid iteration.
        </div>

        <div className="flex gap-6 font-code text-xs">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#c7c4d7] hover:text-[#4cd7f6] transition-colors opacity-80 hover:opacity-100 flex items-center gap-1"
          >
            GitHub
          </a>
          <button
            onClick={() => setModalType('docs')}
            className="text-[#c7c4d7] hover:text-[#4cd7f6] transition-colors opacity-80 hover:opacity-100 cursor-pointer"
          >
            Documentation
          </button>
          <button
            onClick={() => setModalType('status')}
            className="text-[#c7c4d7] hover:text-[#4cd7f6] transition-colors opacity-80 hover:opacity-100 cursor-pointer flex items-center gap-1"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#4cd7f6]"></span>
            API Status
          </button>
          <button
            onClick={() => setModalType('privacy')}
            className="text-[#c7c4d7] hover:text-[#4cd7f6] transition-colors opacity-80 hover:opacity-100 cursor-pointer"
          >
            Privacy
          </button>
        </div>
      </div>
    </footer>
  );
};
