"use client";

import { useChat } from "@ai-sdk/react";
import { useEffect, useRef, useState } from "react";
import { PromptInput } from "./PromptInput";
import { Welcome } from "./Welcome";

export const Chat = () => {
  const [input, setInput] = useState("");
  const { messages, sendMessage, status, stop, error } = useChat();
  const bottomRef = useRef<HTMLDivElement>(null);
  const loading = status === "submitted" || status === "streaming";

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = () => {
    sendMessage({ text: input });
    setInput("");
  };

  const promptInput = (
    <PromptInput mode="chat" value={input} onChange={setInput} onSubmit={send} loading={loading} onStop={stop} />
  );

  if (messages.length === 0) return <Welcome>{promptInput}</Welcome>;

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="min-h-0 flex-1 overflow-y-auto px-5 py-8 sm:px-8">
        <div className="mx-auto flex w-full max-w-3xl flex-col gap-6">
          {messages.map((message) => (
            <div key={message.id} className={message.role === "user" ? "flex justify-end" : "flex justify-start"}>
              <div
                className={
                  message.role === "user"
                    ? "max-w-[85%] rounded-2xl rounded-br-md bg-teal-400/15 px-4 py-3 text-zinc-100"
                    : "max-w-full leading-7 text-zinc-200"
                }
              >
                {message.parts.map((part, i) =>
                  part.type === "text" ? (
                    <p key={`${message.id}-${i}`} className="whitespace-pre-wrap">
                      {part.text}
                    </p>
                  ) : null,
                )}
              </div>
            </div>
          ))}

          {status === "submitted" && <p className="animate-pulse text-sm text-zinc-500">Thinking…</p>}
          {error && <p className="text-sm text-red-400">Something went wrong: {error.message}</p>}
          <div ref={bottomRef} />
        </div>
      </div>

      <div className="shrink-0 px-5 pb-5 sm:px-8">{promptInput}</div>
    </div>
  );
};
