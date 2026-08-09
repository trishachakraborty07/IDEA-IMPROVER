import React from 'react';

interface ErrorStateProps {
  errorTitle?: string;
  errorMessage?: string;
  onGoBack: () => void;
  onTryAgain: () => void;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  errorTitle = 'Input Validation Failed',
  errorMessage = 'The AI requires a foundational prompt to begin architecture generation. Please provide a brief description of your project goal.',
  onGoBack,
  onTryAgain
}) => {
  return (
    <div className="flex-grow flex items-center justify-center p-4 md:p-12 max-w-[1280px] mx-auto w-full min-h-[500px]">
      <section className="w-full max-w-lg bg-[#171f33] border border-[#2d3449] rounded-xl p-8 flex flex-col items-center justify-center shadow-2xl">
        <div className="flex flex-col items-center text-center w-full">
          {/* Error icon circle */}
          <div className="w-16 h-16 rounded-full bg-[#ffb4ab]/10 flex items-center justify-center mb-6 border border-[#ffb4ab]/20">
            <span className="material-symbols-outlined text-[#ffb4ab] text-3xl">
              warning
            </span>
          </div>

          <h2 className="font-display text-2xl font-bold text-[#dae2fd] mb-4">
            {errorTitle}
          </h2>

          <div className="bg-[#060e20] border border-[#464554] rounded-lg p-4 w-full mb-6 text-left font-code text-xs">
            <p className="text-[#ffb4ab] font-bold mb-1.5">
              Error: Empty Context
            </p>
            <p className="text-[#c7c4d7] text-xs leading-relaxed">
              {errorMessage}
            </p>
          </div>

          <div className="flex gap-4 w-full">
            <button
              onClick={onGoBack}
              className="flex-1 bg-[#2d3449] text-[#dae2fd] font-code text-xs font-bold py-3 px-6 rounded hover:bg-[#31394d] transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <span className="material-symbols-outlined text-sm">arrow_back</span>
              Go Back
            </button>

            <button
              onClick={onTryAgain}
              className="flex-1 bg-[#c0c1ff] text-[#1000a9] font-code text-xs font-bold py-3 px-6 rounded hover:bg-[#e1e0ff] transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <span className="material-symbols-outlined text-sm">refresh</span>
              Try Again
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
