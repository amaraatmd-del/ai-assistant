import { SignInButton, SignUpButton } from "@clerk/nextjs";
import { Orbit } from "lucide-react";

export const SignInWelcome = () => (
  <main className="grid min-h-dvh place-items-center bg-[#091414] px-6 text-center">
    <section className="max-w-md">
      <div className="mb-6 flex justify-center">
        <Orbit className="size-6 shrink-0 text-teal-300" strokeWidth={2} />
      </div>

      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Welcome to AI Assistant</h1>
      <p className="mt-4 leading-7 text-zinc-300">Sign in to chat with your AI assistant and create images.</p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <SignInButton mode="modal">
          <button className="rounded-lg bg-teal-400 px-5 py-2.5 text-sm font-medium text-[#091414] transition-colors hover:bg-teal-300">
            Sign in
          </button>
        </SignInButton>
        <SignUpButton mode="modal">
          <button className="rounded-lg border border-white/15 px-5 py-2.5 text-sm font-medium transition-colors hover:bg-white/10">
            Sign up
          </button>
        </SignUpButton>
      </div>
    </section>
  </main>
);
