"use client";

import { useState } from "react";
import { Download, Image as ImageIcon, Loader2 } from "lucide-react";
import { PromptInput } from "@/app/_components";

export const ImagePageContent = () => {
  const [prompt, setPrompt] = useState("");
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generate = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });
      const data: { svg?: string; error?: string } = await res.json();
      if (!res.ok || !data.svg) throw new Error(data.error ?? "Image generation failed");

      const svg = data.svg;
     
      setImageUrl((old) => {
        if (old) URL.revokeObjectURL(old);
        return URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Image generation failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-0 flex-1 overflow-y-auto bg-[#091414] px-5 py-8 sm:px-8 sm:py-10">
      <div className="mx-auto grid w-full max-w-6xl gap-10 lg:grid-cols-[minmax(18rem,0.8fr)_minmax(0,1.2fr)] lg:items-start">
        <section className="space-y-5">
          <div>
            <p className="text-sm font-medium text-teal-300">Image studio</p>
            <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">Bring an idea to life.</h1>
            <p className="mt-3 max-w-lg leading-7 text-zinc-400">Draft a description of a scene, subject, or style.</p>
          </div>
          <PromptInput mode="image" value={prompt} onChange={setPrompt} onSubmit={generate} loading={loading} />
          {error && <p className="text-sm text-red-400">{error}</p>}
        </section>

        <section className="min-w-0 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Current image</h2>
            {imageUrl && !loading && (
              <a
                href={imageUrl}
                download="image.svg"
                className="flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm text-zinc-300 transition-colors hover:bg-white/10"
              >
                <Download size={16} /> Download
              </a>
            )}
          </div>
          <div className="grid min-h-80 place-items-center overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-4 sm:min-h-[28rem]">
            {loading ? (
              <div className="flex flex-col items-center gap-3 text-zinc-400">
                <Loader2 className="animate-spin text-teal-300" size={28} />
                <p className="text-sm">Claude is drawing your image… (15–40 sec)</p>
              </div>
            ) : imageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={imageUrl} alt={prompt} className="h-auto w-full rounded-2xl" />
            ) : (
              <div className="max-w-sm space-y-3 text-center">
                <div className="mx-auto grid size-12 place-items-center rounded-2xl border border-teal-300/20 bg-teal-300/10">
                  <ImageIcon className="text-teal-300" size={22} />
                </div>
                <p className="font-medium text-zinc-200">No image yet</p>
                <p className="text-sm leading-6 text-zinc-500">Describe something and press Generate.</p>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
};
