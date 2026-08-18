"use client";

import { useEffect, useState } from "react";
import PromptForm from "@/components/PromptForm";
import ResponseCard from "@/components/ResponseCard";
import ChatHistory from "@/components/ChatHistory";
import { ChatItem } from "@/types/chat";
import {
  clearStoredChats,
  getStoredChats,
  saveStoredChats,
} from "@/lib/storage";

export default function HomePage() {
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [chats, setChats] = useState<ChatItem[]>([]);

  useEffect(() => {
    setChats(getStoredChats());
  }, []);

  const handleSubmit = async () => {
    const trimmedPrompt = prompt.trim();

    if (!trimmedPrompt) {
      setError("Please enter a prompt before submitting.");
      setResponse("");
      return;
    }

    setIsLoading(true);
    setError(null);
    setResponse("");

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt: trimmedPrompt }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Request failed.");
      }

      setResponse(data.response);

      const newChat: ChatItem = {
        id: crypto.randomUUID(),
        prompt: trimmedPrompt,
        response: data.response,
        createdAt: new Date().toISOString(),
      };

      const updatedChats = [newChat, ...chats];
      setChats(updatedChats);
      saveStoredChats(updatedChats);
      setPrompt("");
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "An unexpected error occurred.";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearHistory = () => {
    setChats([]);
    clearStoredChats();
  };

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto flex max-w-4xl flex-col gap-6">
        <header className="space-y-3">
          <span className="inline-flex rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">
            Travel AI Assistant
          </span>

          <div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">
              Build travel responses with AI
            </h1>
            <p className="mt-2 max-w-2xl text-gray-600">
              Enter a travel-related prompt to generate a helpful response. This
              demo focuses on clean UI, responsive layout, reusable components,
              loading and error handling, and lightweight local history.
            </p>
          </div>
        </header>

        <PromptForm
          prompt={prompt}
          onPromptChange={setPrompt}
          onSubmit={handleSubmit}
          isLoading={isLoading}
        />

        <ResponseCard response={response} error={error} />

        <ChatHistory chats={chats} onClear={handleClearHistory} />
      </div>
    </main>
  );
}