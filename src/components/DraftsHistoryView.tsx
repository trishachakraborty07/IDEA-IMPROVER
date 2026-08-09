import React from 'react';
import { ProjectBlueprint } from '../types/blueprint';

interface DraftsHistoryViewProps {
  drafts: ProjectBlueprint[];
  onSelectDraft: (blueprint: ProjectBlueprint) => void;
  onDeleteDraft: (id: string) => void;
  onClearAll: () => void;
  onNewIdea: () => void;
  title: string;
}

export const DraftsHistoryView: React.FC<DraftsHistoryViewProps> = ({
  drafts,
  onSelectDraft,
  onDeleteDraft,
  onClearAll,
  onNewIdea,
  title
}) => {
  return (
    <div className="flex-grow w-full max-w-[1280px] mx-auto px-4 md:px-12 py-10 flex flex-col gap-8">
      <div className="flex justify-between items-center border-b border-[#2d3449] pb-4">
        <div>
          <h1 className="font-display text-3xl font-extrabold text-[#dae2fd]">
            {title} ({drafts.length})
          </h1>
          <p className="text-[#c7c4d7] font-code text-xs mt-1">
            Access your saved project architectures, export reports, or tweak existing concepts.
          </p>
        </div>

        <div className="flex gap-3">
          {drafts.length > 0 && (
            <button
              onClick={onClearAll}
              className="font-code text-xs text-[#ffb4ab] hover:underline cursor-pointer px-2 py-1"
            >
              Clear All
            </button>
          )}
          <button
            onClick={onNewIdea}
            className="ai-gradient-btn text-[#001f26] font-code text-xs font-bold px-4 py-2 rounded flex items-center gap-1 cursor-pointer"
          >
            <span className="material-symbols-outlined text-sm">add</span>
            New Idea
          </button>
        </div>
      </div>

      {drafts.length === 0 ? (
        <div className="bg-[#131b2e] border border-[#2d3449] rounded-xl p-12 text-center flex flex-col items-center justify-center gap-4 my-8 max-w-md mx-auto">
          <span className="material-symbols-outlined text-4xl text-[#908fa0]">folder_open</span>
          <h3 className="font-display text-xl font-bold text-[#dae2fd]">No Saved Blueprints</h3>
          <p className="font-code text-xs text-[#c7c4d7]">
            You haven't generated or saved any project architectures yet. Enter an idea on the homepage to start!
          </p>
          <button
            onClick={onNewIdea}
            className="mt-2 ai-gradient-btn text-[#001f26] font-code text-xs font-bold px-6 py-2.5 rounded-lg hover:opacity-90 transition-opacity cursor-pointer"
          >
            Create First Idea
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 font-display">
          {drafts.map((blueprint) => (
            <div
              key={blueprint.id}
              className="glass-panel rounded-xl p-6 border border-[#334155] hover:border-[#c0c1ff] transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-start mb-3 font-code text-xs">
                  <span className="text-[#4cd7f6] font-bold bg-[#03b5d3]/10 px-2 py-0.5 rounded border border-[#03b5d3]/20">
                    Score {blueprint.uniquenessScore}/100
                  </span>
                  <span className="text-[#908fa0] text-[10px]">
                    {new Date(blueprint.createdAt).toLocaleDateString()}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#dae2fd] mb-1">
                  {blueprint.projectName}
                </h3>

                <p className="font-code text-xs text-[#c0c1ff] mb-3 line-clamp-1">
                  {blueprint.tagline}
                </p>

                <p className="text-xs text-[#c7c4d7] line-clamp-2 leading-relaxed mb-4">
                  "{blueprint.originalConcept}"
                </p>
              </div>

              <div>
                <div className="flex flex-wrap gap-1 mb-4 font-code text-[10px]">
                  {blueprint.techStack.slice(0, 3).map((t, idx) => (
                    <span key={idx} className="bg-[#131b2e] text-[#c7c4d7] px-2 py-0.5 rounded border border-[#2d3449]">
                      {t.name}
                    </span>
                  ))}
                  {blueprint.techStack.length > 3 && (
                    <span className="text-[#908fa0] px-1">+{blueprint.techStack.length - 3} more</span>
                  )}
                </div>

                <div className="flex gap-2 pt-2 border-t border-[#2d3449]">
                  <button
                    onClick={() => onSelectDraft(blueprint)}
                    className="flex-1 bg-[#8083ff] text-[#0d0096] font-code text-xs font-bold py-2 rounded hover:bg-[#c0c1ff] transition-colors cursor-pointer text-center"
                  >
                    Open Blueprint
                  </button>

                  <button
                    onClick={() => onDeleteDraft(blueprint.id)}
                    className="px-3 bg-[#2d3449] hover:bg-[#ff516a]/20 text-[#ffb4ab] rounded transition-colors cursor-pointer"
                    title="Delete Blueprint"
                  >
                    <span className="material-symbols-outlined text-sm">delete</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
