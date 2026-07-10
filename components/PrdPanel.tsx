"use client";

import { marked } from "marked";

interface PrdSection {
  heading: string;
  content: string;
}

interface PrdData {
  title: string;
  sections: PrdSection[];
}

export default function PrdPanel({ prd }: { prd: PrdData | null }) {
  if (!prd) {
    return (
      <div className="h-full flex items-center justify-center text-zinc-600">
        <div className="text-center">
          <div className="text-4xl mb-4">📄</div>
          <p>PRD akan muncul di sini</p>
          <p className="text-sm mt-2">Setelah di-generate dari chat</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto overflow-x-hidden p-6">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold mb-6 text-white">{prd.title}</h1>
        <div className="space-y-6">
          {prd.sections.map((section, i) => (
            <div key={i}>
              <h2 className="text-lg font-semibold mb-3 text-violet-400 border-b border-zinc-800 pb-2">
                {section.heading}
              </h2>
              <div
                className="prose prose-invert prose-sm max-w-none text-zinc-300 leading-relaxed"
                dangerouslySetInnerHTML={{
                  __html: marked.parse(section.content) as string,
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
