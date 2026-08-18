"use client";

type SuggestedPromptsProps = {
  onSelectPrompt: (prompt: string) => void;
  disabled?: boolean;
};

const prompts = [
  "Plan a 3-day business trip to Chicago.",
  "What should I pack for a week in London in the spring?",
  "Give me tips for staying productive during a long layover.",
  "Create a simple leisure weekend itinerary for Miami.",
];

export default function SuggestedPrompts({
  onSelectPrompt,
  disabled = false,
}: SuggestedPromptsProps) {
  return (
    <div className="space-y-3">
      <p className="text-sm font-medium text-gray-700">Try a sample prompt:</p>
      <div className="flex flex-wrap gap-2">
        {prompts.map((prompt) => (
          <button
            key={prompt}
            type="button"
            onClick={() => onSelectPrompt(prompt)}
            disabled={disabled}
            className="rounded-full border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {prompt}
          </button>
        ))}
      </div>
    </div>
  );
}