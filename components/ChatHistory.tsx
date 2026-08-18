"use client";

import { ChatItem } from "@/types/chat";

type ChatHistoryProps = {
  chats: ChatItem[];
  onClear: () => void;
};

export default function ChatHistory({ chats, onClear }: ChatHistoryProps) {
  if (!chats.length) return null;

  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">Recent history</h2>
          <p className="mt-1 text-sm text-gray-600">
            Previously submitted prompts and responses.
          </p>
        </div>

        <button
          type="button"
          onClick={onClear}
          className="rounded-xl border border-gray-300 px-3 py-2 text-sm text-gray-700 transition hover:bg-gray-50"
        >
          Clear
        </button>
      </div>

      <div className="space-y-4">
        {chats.map((chat) => (
          <article key={chat.id} className="rounded-xl border border-gray-200 p-4">
            <div className="mb-3">
              <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-gray-500">
                Prompt
              </p>
              <p className="whitespace-pre-wrap text-sm text-gray-800">{chat.prompt}</p>
            </div>

            <div>
              <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-gray-500">
                Response
              </p>
              <p className="whitespace-pre-wrap text-sm leading-6 text-gray-700">
                {chat.response}
              </p>
            </div>

            <p className="mt-3 text-xs text-gray-400">
              {new Date(chat.createdAt).toLocaleString()}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}