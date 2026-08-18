"use client";

import SuggestedPrompts from "./SuggestedPrompts";

type PromptFormProps = {
  prompt: string;
  onPromptChange: (value: string) => void;
  onSubmit: () => void;
  isLoading: boolean;
};

export default function PromptForm({
  prompt,
  onPromptChange,
  onSubmit,
  isLoading,
}: PromptFormProps) {
  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-gray-900">Ask the assistant</h2>
        <p className="mt-1 text-sm text-gray-600">
          Enter a travel-related prompt and generate a response.
        </p>
      </div>

      <label htmlFor="prompt" className="mb-2 block text-sm font-medium text-gray-700">
        Prompt
      </label>

<textarea
  id="prompt"
  value={prompt}
  onChange={(e) => onPromptChange(e.target.value)}
  onKeyDown={(e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      onSubmit();
    }
  }}
  placeholder="Example: Plan a 3-day business trip to Chicago."
  rows={6}
  disabled={isLoading}
  className="w-full rounded-xl border border-gray-300 p-4 text-sm text-black outline-none transition focus:border-black disabled:bg-gray-50"
/>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={onSubmit}
          disabled={isLoading || !prompt.trim()}
          className="rounded-xl bg-black px-4 py-2 text-sm font-medium text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isLoading ? "Generating..." : "Submit"}
        </button>

        <p className="text-sm text-gray-500">
          {isLoading
            ? "Generating your response..."
            : "Responses are generated through our server-side API."}
        </p>
      </div>

      <div className="mt-6">
        <SuggestedPrompts onSelectPrompt={onPromptChange} disabled={isLoading} />
      </div>
    </section>
  );
}