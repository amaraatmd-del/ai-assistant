"use client";

import { Textarea } from "@/components/ui/textarea";
import { ArrowUp, Image as ImageIcon, Loader2, MessageSquare, Square } from "lucide-react";
import type { FormEvent, KeyboardEvent } from "react";

type PromptInputProps = {
  mode: "chat" | "image";
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  loading?: boolean;
  onStop?: () => void;
};

export const PromptInput = ({ mode, value, onChange, onSubmit, loading = false, onStop }: PromptInputProps) => {
  const ModeIcon = mode === "image" ? ImageIcon : MessageSquare;
  const canSend = value.trim().length > 0 && !loading;

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (canSend) onSubmit();
  };

  // Enter дарахад илгээнэ, Shift+Enter шинэ мөр.
  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      if (canSend) onSubmit();
    }
  };

  return (
    <form className="mx-auto w-full max-w-3xl" onSubmit={handleSubmit}>
      <div className="rounded-3xl border border-white/10 bg-[#132725] p-3 shadow-2xl shadow-black/20 transition-colors focus-within:border-teal-300/40 sm:p-4">
        <label className="sr-only" htmlFor={`${mode}-draft`}>
          {mode === "image" ? "Image description" : "Message"}
        </label>
        <Textarea
          id={`${mode}-draft`}
          className="min-h-20 max-h-48 resize-none border-0 bg-transparent px-2 py-2 text-zinc-100 shadow-none placeholder:text-zinc-500 focus-visible:ring-0"
          placeholder={mode === "image" ? "Describe an image…" : "Ask anything…"}
          value={value}
          maxLength={8000}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={handleKeyDown}
        />
        <div className="flex items-center justify-between gap-2 px-1 pt-2 text-xs text-zinc-400">
          <span className="flex items-center gap-2">
            <ModeIcon className="shrink-0 text-teal-300" size={16} />
            {mode === "image" ? "Image generation" : "Chat"} · Claude
          </span>

          {loading && onStop ? (
            <button
              type="button"
              onClick={onStop}
              title="Stop"
              className="grid size-9 place-items-center rounded-full bg-white/10 text-zinc-100 transition-colors hover:bg-white/20"
            >
              <Square size={14} fill="currentColor" />
            </button>
          ) : (
            <button
              type="submit"
              disabled={!canSend}
              title={mode === "image" ? "Generate" : "Send"}
              className="flex h-9 items-center gap-2 rounded-full bg-teal-400 px-4 text-sm font-medium text-[#091414] transition-colors hover:bg-teal-300 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {loading ? <Loader2 className="animate-spin" size={16} /> : mode === "image" ? <ImageIcon size={16} /> : <ArrowUp size={16} />}
              <span>{mode === "image" ? (loading ? "Generating…" : "Generate") : "Send"}</span>
            </button>
          )}
        </div>
      </div>
    </form>
  );
};
